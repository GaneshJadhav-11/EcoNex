function getEWasteStorePlugin() {
    const capacitor = window.Capacitor;
    if (!capacitor) return null;
    if (capacitor.Plugins && capacitor.Plugins.EWasteStore) {
        return capacitor.Plugins.EWasteStore;
    }
    if (typeof capacitor.registerPlugin === 'function') {
        return capacitor.registerPlugin('EWasteStore');
    }
    return null;
}

// Create lot offline using Room Database
async function saveLotOffline(lotData) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.createLot(lotData);
        } catch (e) {
            console.error("Failed to save lot offline:", e);
            throw e;
        }
    } else {
        console.warn("EWasteStore plugin not available on web.");
        return { id: "web_" + Date.now(), ...lotData, syncStatus: "PENDING" };
    }
}

// Get all offline saved lots
async function getOfflineLots() {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            const res = await store.getLots();
            return res.lots || [];
        } catch (e) {
            console.error("Failed to get lots:", e);
            return [];
        }
    }
    return [];
}

// Get handover events for a lot
async function getHandoverEvents(lotId) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            const res = await store.getHandoverEvents({ lotId });
            return res.events || [];
        } catch (e) {
            console.error("Failed to get handover events:", e);
            return [];
        }
    }
    return [];
}

// Record digital handover event
async function recordHandoverEvent(eventData) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.recordHandoverEvent(eventData);
        } catch (e) {
            console.error("Failed to record handover event:", e);
        }
    }
}

// Get transactions and earnings
async function getTransactions(collectorId) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.getTransactions({ collectorId: collectorId || "default_collector" });
        } catch (e) {
            console.error("Failed to get transactions:", e);
            return { transactions: [], totalEarnings: 0 };
        }
    }
    return { transactions: [], totalEarnings: 0 };
}

// Record transaction (earnings)
async function recordTransaction(transactionData) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.recordTransaction(transactionData);
        } catch (e) {
            console.error("Failed to record transaction:", e);
        }
    }
}

async function updatePaymentStatusNative(lotId, status) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.updatePaymentStatus({ lotId: lotId, paymentStatus: status });
        } catch (e) {
            console.error("Failed to update payment status:", e);
        }
    }
}

// Recycler Profiles
async function saveRecyclerProfileNative(profileData) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.saveRecyclerProfile(profileData);
        } catch (e) {
            console.error("Failed to save recycler profile natively:", e);
        }
    }
}

async function getRecyclerProfileNative(recyclerId) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.getRecyclerProfile({ id: recyclerId });
        } catch (e) {
            console.warn("Profile not found natively:", e);
            return null;
        }
    }
    return null;
}

// Offers
async function submitOfferNative(offerData) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.submitOffer(offerData);
        } catch (e) {
            console.error("Failed to submit offer natively:", e);
        }
    }
}

async function getOffersForLotNative(lotId) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.getOffersForLot({ lotId: lotId });
        } catch (e) {
            console.error("Failed to get offers for lot:", e);
        }
    }
    return null;
}

async function getOffersByRecyclerNative(recyclerId) {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.getOffersByRecycler({ recyclerId: recyclerId });
        } catch (e) {
            console.error("Failed to get offers by recycler:", e);
        }
    }
    return null;
}

// Manual sync trigger
async function triggerSync() {
    const store = getEWasteStorePlugin();
    if (store) {
        try {
            return await store.syncPending();
        } catch (e) {
            console.error("Sync trigger error:", e);
        }
    }
}
