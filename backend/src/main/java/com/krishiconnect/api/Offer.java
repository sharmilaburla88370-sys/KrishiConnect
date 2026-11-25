package com.krishiconnect.api;
import jakarta.persistence.*;
@Entity @Table(name="buyer_offers")
public class Offer {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 private String cropName; private String buyerName; private Integer quantity; private Double price; private String status="Pending";
 public Offer() {}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getCropName(){return cropName;} public void setCropName(String v){cropName=v;}
 public String getBuyerName(){return buyerName;} public void setBuyerName(String v){buyerName=v;}
 public Integer getQuantity(){return quantity;} public void setQuantity(Integer v){quantity=v;}
 public Double getPrice(){return price;} public void setPrice(Double v){price=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;}
}
