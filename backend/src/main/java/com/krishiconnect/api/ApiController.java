package com.krishiconnect.api;
import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import jakarta.validation.Valid;

@RestController @RequestMapping("/api") @CrossOrigin(origins="*")
public class ApiController {
 private final CropListingRepository listings; private final OfferRepository offers;
 public ApiController(CropListingRepository l, OfferRepository o){listings=l;offers=o;}
 @GetMapping("/health") public Map<String,Object> health(){return Map.of("status","UP","application","KrishiConnect API");}
 @GetMapping("/listings") public List<CropListing> allListings(){return listings.findAll();}
 @PostMapping("/listings") public ResponseEntity<CropListing> addListing(@Valid @RequestBody CropListing item){if(item.getStatus()==null)item.setStatus("Available");return ResponseEntity.status(HttpStatus.CREATED).body(listings.save(item));}
 @GetMapping("/offers") public List<Offer> allOffers(){return offers.findAll();}
 @PostMapping("/offers") public ResponseEntity<Offer> addOffer(@RequestBody Offer offer){if(offer.getStatus()==null)offer.setStatus("Pending");return ResponseEntity.status(HttpStatus.CREATED).body(offers.save(offer));}
 @PatchMapping("/offers/{id}/status") public Offer updateOffer(@PathVariable Long id,@RequestParam String status){if(!List.of("Pending","Accepted","Rejected","Countered").contains(status))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid offer status");Offer o=offers.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Offer not found"));o.setStatus(status);return offers.save(o);}
 @GetMapping("/market-prices") public List<Map<String,Object>> prices(){return List.of(Map.of("crop","Paddy","market","Demo market - Andhra Pradesh","price",2380,"unit","₹/quintal","source","Sample data","updatedAt","2026-11-21"),Map.of("crop","Red Chilli","market","Demo market - Andhra Pradesh","price",12800,"unit","₹/quintal","source","Sample data","updatedAt","2026-11-21"));}
 @PostMapping("/profit/calculate") public Map<String,Object> profit(@RequestBody Map<String,Double> p){double gross=p.getOrDefault("price",0d)*p.getOrDefault("quantity",0d);double cost=p.getOrDefault("productionCost",0d)+p.getOrDefault("transportCost",0d)+p.getOrDefault("otherCost",0d);return Map.of("grossRevenue",gross,"totalExpenses",cost,"estimatedProfit",gross-cost);}
 @GetMapping("/dashboard/summary") public Map<String,Object> summary(){return Map.of("cropListings",listings.count(),"offers",offers.count(),"pendingOffers",offers.findAll().stream().filter(o->"Pending".equals(o.getStatus())).count());}
}
