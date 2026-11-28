package com.krishiconnect.api;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface TransportBookingRepository extends JpaRepository<TransportBooking,Long> {
 List<TransportBooking> findAllByOrderByCreatedAtDesc();
}
