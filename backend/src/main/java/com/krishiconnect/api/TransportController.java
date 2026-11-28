package com.krishiconnect.api;
import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import jakarta.validation.Valid;

@RestController @RequestMapping("/api/transport") @CrossOrigin(origins="*")
public class TransportController {
 private final TransportBookingRepository bookings;
 private static final List<String> STATUSES=List.of("Requested","Confirmed","Pickup Scheduled","Picked Up","In Transit","Delivered","Cancelled");
 public TransportController(TransportBookingRepository bookings){this.bookings=bookings;}
 @GetMapping("/bookings") public List<TransportBooking> all(){return bookings.findAllByOrderByCreatedAtDesc();}
 @PostMapping("/bookings") public ResponseEntity<TransportBooking> create(@Valid @RequestBody TransportBooking b){b.setStatus("Requested");b.setTrackingNote("Transport request created");return ResponseEntity.status(HttpStatus.CREATED).body(bookings.save(b));}
 @PatchMapping("/bookings/{id}") public TransportBooking update(@PathVariable Long id,@RequestBody Map<String,String> body){
  TransportBooking b=bookings.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Booking not found"));
  String status=body.get("status"); if(status!=null){if(!STATUSES.contains(status))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid delivery status");b.setStatus(status);}
  if(body.containsKey("transporterName"))b.setTransporterName(body.get("transporterName"));
  if(body.containsKey("trackingNote"))b.setTrackingNote(body.get("trackingNote"));
  if(body.containsKey("transportCost")){try{double cost=Double.parseDouble(body.get("transportCost"));if(cost<0)throw new NumberFormatException();b.setTransportCost(cost);}catch(Exception e){throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Transport cost must be zero or more");}}
  return bookings.save(b);
 }
 @GetMapping("/statuses") public List<String> statuses(){return STATUSES;}
}
