package com.krishiconnect.api;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.Instant;

@Entity
@Table(name="transport_bookings")
public class TransportBooking {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String cropName;
 @NotBlank private String requesterName;
 @NotBlank private String pickupLocation;
 @NotBlank private String deliveryLocation;
 @Positive private Integer quantity;
 private String vehicleType="Any suitable vehicle";
 private String transporterName;
 @PositiveOrZero private Double transportCost;
 private String status="Requested";
 private String trackingNote="Transport request created";
 private Instant createdAt=Instant.now();
 private Instant updatedAt=Instant.now();
 public TransportBooking() {}
 @PreUpdate public void touch(){updatedAt=Instant.now();}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getCropName(){return cropName;} public void setCropName(String v){cropName=v;}
 public String getRequesterName(){return requesterName;} public void setRequesterName(String v){requesterName=v;}
 public String getPickupLocation(){return pickupLocation;} public void setPickupLocation(String v){pickupLocation=v;}
 public String getDeliveryLocation(){return deliveryLocation;} public void setDeliveryLocation(String v){deliveryLocation=v;}
 public Integer getQuantity(){return quantity;} public void setQuantity(Integer v){quantity=v;}
 public String getVehicleType(){return vehicleType;} public void setVehicleType(String v){vehicleType=v;}
 public String getTransporterName(){return transporterName;} public void setTransporterName(String v){transporterName=v;}
 public Double getTransportCost(){return transportCost;} public void setTransportCost(Double v){transportCost=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;}
 public String getTrackingNote(){return trackingNote;} public void setTrackingNote(String v){trackingNote=v;}
 public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant v){createdAt=v;}
 public Instant getUpdatedAt(){return updatedAt;} public void setUpdatedAt(Instant v){updatedAt=v;}
}
