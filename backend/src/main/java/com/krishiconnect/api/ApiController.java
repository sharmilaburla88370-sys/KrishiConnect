package com.krishiconnect.api;
import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import jakarta.validation.Valid;

@RestController @RequestMapping("/api") @CrossOrigin(origins="*")
public class ApiController {
 private final CropListingRepository listings; private final OfferRepository offers; private final TransportBookingRepository transportBookings;
 public ApiController(CropListingRepository l, OfferRepository o, TransportBookingRepository t){listings=l;offers=o;transportBookings=t;}
 @GetMapping("/health") public Map<String,Object> health(){return Map.of("status","UP","application","KrishiConnect API");}
 @GetMapping("/listings") public List<CropListing> allListings(){return listings.findAll();}
 @PostMapping("/listings") public ResponseEntity<CropListing> addListing(@Valid @RequestBody CropListing item){if(item.getStatus()==null)item.setStatus("Available");return ResponseEntity.status(HttpStatus.CREATED).body(listings.save(item));}
 @GetMapping("/offers") public List<Offer> allOffers(){return offers.findAll();}
 @PostMapping("/offers") public ResponseEntity<Offer> addOffer(@RequestBody Offer offer){if(offer.getStatus()==null)offer.setStatus("Pending");return ResponseEntity.status(HttpStatus.CREATED).body(offers.save(offer));}
 @PatchMapping("/offers/{id}/status") public Offer updateOffer(@PathVariable Long id,@RequestParam String status){if(!List.of("Pending","Accepted","Rejected","Countered").contains(status))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid offer status");Offer o=offers.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Offer not found"));o.setStatus(status);return offers.save(o);}
 @GetMapping("/market-prices") public List<Map<String,Object>> prices(){return List.of(Map.of("crop","Paddy","market","Demo market - Andhra Pradesh","price",2380,"unit","₹/quintal","source","Sample data","updatedAt","2026-11-21"),Map.of("crop","Red Chilli","market","Demo market - Andhra Pradesh","price",12800,"unit","₹/quintal","source","Sample data","updatedAt","2026-11-21"));}
 @PostMapping("/profit/calculate") public Map<String,Object> profit(@RequestBody Map<String,Double> p){double gross=p.getOrDefault("price",0d)*p.getOrDefault("quantity",0d);double cost=p.getOrDefault("productionCost",0d)+p.getOrDefault("transportCost",0d)+p.getOrDefault("otherCost",0d);return Map.of("grossRevenue",gross,"totalExpenses",cost,"estimatedProfit",gross-cost);}

 @PostMapping("/advisor") public Map<String,Object> advisor(@RequestBody Map<String,Object> request){
  String crop=String.valueOf(request.getOrDefault("crop","" )).trim();
  if(crop.isBlank()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Enter a crop name");
  double quantity=number(request.get("quantity"),1d);
  double productionCost=number(request.get("productionCost"),0d);
  double transportCost=number(request.get("transportCost"),0d);
  List<Offer> matching=offers.findAll().stream().filter(o->o.getCropName()!=null && o.getCropName().toLowerCase(Locale.ROOT).contains(crop.toLowerCase(Locale.ROOT)) && ("Pending".equals(o.getStatus())||"Accepted".equals(o.getStatus()))).toList();
  List<CropListing> cropListings=listings.findAll().stream().filter(l->l.getCropName()!=null && l.getCropName().toLowerCase(Locale.ROOT).contains(crop.toLowerCase(Locale.ROOT))).toList();
  Optional<Offer> best=matching.stream().filter(o->o.getPrice()!=null).max(Comparator.comparing(Offer::getPrice));
  double reference=best.map(Offer::getPrice).orElseGet(()->cropListings.stream().map(CropListing::getPrice).filter(Objects::nonNull).mapToDouble(Double::doubleValue).average().orElse(0));
  double gross=reference*quantity; double net=gross-productionCost-transportCost;
  String recommendation; String source;
  if(best.isPresent()){recommendation="The highest matching platform offer is ₹"+String.format(Locale.US,"%.2f",reference)+" per quintal from "+best.get().getBuyerName()+". Compare its quantity and delivery terms before accepting.";source="Stored KrishiConnect buyer offers";}
  else if(!cropListings.isEmpty()){recommendation="No active buyer offer was found for this crop. The average asking price in your platform listings is ₹"+String.format(Locale.US,"%.2f",reference)+" per quintal. Request buyer quotes before deciding.";source="Stored KrishiConnect crop listings";}
  else {recommendation="No matching crop listings or buyer offers exist in the platform yet. Add a crop listing or collect buyer quotes before making a selling decision.";source="No matching platform records";}
  return Map.of("crop",crop,"matchingOffers",matching.size(),"matchingListings",cropListings.size(),"referencePricePerQuintal",reference,"quantityQuintals",quantity,"estimatedGrossRevenue",gross,"estimatedNetAfterEnteredCosts",net,"recommendation",recommendation,"dataSource",source,"disclaimer","This is a calculation from current KrishiConnect database records, not a live market feed or guaranteed price forecast.");
 }
 private double number(Object value,double fallback){try{return value==null?fallback:Double.parseDouble(value.toString());}catch(Exception e){return fallback;}}

 @GetMapping("/dashboard/summary") public Map<String,Object> summary(){return Map.of("cropListings",listings.count(),"offers",offers.count(),"pendingOffers",offers.findAll().stream().filter(o->"Pending".equals(o.getStatus())).count());}
}
