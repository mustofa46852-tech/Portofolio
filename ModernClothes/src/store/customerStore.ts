import { create } from "zustand";
import { STORAGE_KEYS } from "../config/store";
import { emptyCustomer, parseCustomer } from "../lib/customer";
import { readJson, safeRemove, storageAvailable, writeJson } from "../lib/storage";
import type { CustomerInfo } from "../types";

const loaded = readJson(STORAGE_KEYS.customer, (raw) => parseCustomer((raw as { data?: unknown } | null)?.data));

interface CustomerState {
  saved: CustomerInfo | null; // only exists if the customer agreed to remember
  /** Returns true if persisted to the browser. */
  save: (c: CustomerInfo) => boolean;
  clearSaved: () => void;
}

export const useCustomerStore = create<CustomerState>((set) => ({
  saved: loaded.value,
  save: (c) => {
    const ok = storageAvailable() && writeJson(STORAGE_KEYS.customer, { v: 1, data: c });
    set({ saved: ok ? c : null });
    return ok;
  },
  clearSaved: () => {
    safeRemove(STORAGE_KEYS.customer);
    set({ saved: null });
  },
}));

export const initialCustomer = (): CustomerInfo => ({ ...emptyCustomer, ...(useCustomerStore.getState().saved ?? {}) });
