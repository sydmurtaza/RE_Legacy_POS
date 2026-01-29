package com.pos.repository;

import com.pos.model.Item;
import com.pos.model.Item.ItemType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    Optional<Item> findByName(String name);
    List<Item> findByItemType(ItemType itemType);
    
    @Query("SELECT i FROM Item i WHERE i.quantity > 0")
    List<Item> findAvailableItems();
    
    @Query("SELECT i FROM Item i WHERE i.quantity < :threshold")
    List<Item> findLowStockItems(@Param("threshold") Integer threshold);
}

