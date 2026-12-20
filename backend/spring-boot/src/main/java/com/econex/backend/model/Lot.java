package com.econex.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonAlias;

@Entity
public class Lot {

    @Id
    private String id;

    private String material;
    private String weight;
    
    @JsonProperty("condition")
    private String lotCondition; // 'condition' is a reserved word in some DBs, though usually fine as column, but named lotCondition to avoid conflicts if needed, actually I'll just name it condition. Wait, in Postgres 'condition' is reserved. Let's use name="condition".

    private String description;
    private String location;
    private Double latitude;
    private Double longitude;

    @JsonAlias({"photo_path", "photoPath"})
    private String photoPath;

    @JsonAlias({"created_at", "createdAt"})
    private String createdAt;

    private String status;

    @JsonAlias({"sync_status", "syncStatus"})
    private String syncStatus;

    @JsonAlias({"retry_count", "retryCount"})
    private Integer retryCount;

    @JsonAlias({"server_id", "serverId"})
    private String serverId;

    public Lot() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public String getLotCondition() {
        return lotCondition;
    }

    public void setLotCondition(String lotCondition) {
        this.lotCondition = lotCondition;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public String getPhotoPath() {
        return photoPath;
    }

    public void setPhotoPath(String photoPath) {
        this.photoPath = photoPath;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getSyncStatus() {
        return syncStatus;
    }

    public void setSyncStatus(String syncStatus) {
        this.syncStatus = syncStatus;
    }

    public Integer getRetryCount() {
        return retryCount;
    }

    public void setRetryCount(Integer retryCount) {
        this.retryCount = retryCount;
    }

    public String getServerId() {
        return serverId;
    }

    public void setServerId(String serverId) {
        this.serverId = serverId;
    }
}
