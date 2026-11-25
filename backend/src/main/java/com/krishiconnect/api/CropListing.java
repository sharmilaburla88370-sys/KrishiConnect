package com.krishiconnect.api;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity @Table(name="crop_listings")
public class CropListing {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String cropName;
 private String variety;
 @Positive private Integer quantity;
 private String unit="quintals";
 @Positive private Double price;
 private String location;
 private String harvestDate;
 private String category;
 private String status="Available";
 public CropListing() {}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getCropName(){return cropName;} public void setCropName(String v){cropName=v;}
 public String getVariety(){return variety;} public void setVariety(String v){variety=v;}
 public Integer getQuantity(){return quantity;} public void setQuantity(Integer v){quantity=v;}
 public String getUnit(){return unit;} public void setUnit(String v){unit=v;}
 public Double getPrice(){return price;} public void setPrice(Double v){price=v;}
 public String getLocation(){return location;} public void setLocation(String v){location=v;}
 public String getHarvestDate(){return harvestDate;} public void setHarvestDate(String v){harvestDate=v;}
 public String getCategory(){return category;} public void setCategory(String v){category=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;}
}
