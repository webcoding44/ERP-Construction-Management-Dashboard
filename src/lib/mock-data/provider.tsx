"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  addDocumentRecords,
  closeSafetyReport,
  createApprovalRequestRecord,
  createProjectRecord,
  createPurchaseOrderRecord,
  createSafetyReportRecord,
  createTaskRecord,
  deleteTaskRecord,
  getDemoSnapshot,
  markAllNotificationsRead,
  saveDemoSnapshot,
  setNotificationRead,
  submitTimesheetWeek,
  updateApprovalStatus,
  updatePurchaseOrderStatus,
  updateTaskStatus,
  updateTimesheetHour,
  type CreateApprovalInput,
  type CreateProjectInput,
  type CreatePurchaseOrderInput,
  type CreateTaskInput,
  type CreateSafetyReportInput,
} from "./service";
import { initialDemoData } from "./seed";
import type { ApprovalRequest, DemoDataState, PurchaseOrder, Task } from "./types";

interface DemoDataContextValue {
  data: DemoDataState;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  lastUpdated: string;
  refresh: () => Promise<void>;
  createProject: (input: CreateProjectInput) => Promise<void>;
  createTask: (input: CreateTaskInput) => Promise<void>;
  updateTask: (id: string, status: Task["status"]) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
  createApproval: (input: CreateApprovalInput) => Promise<void>;
  updateApproval: (id: string, status: ApprovalRequest["status"]) => Promise<void>;
  createPurchaseOrder: (input: CreatePurchaseOrderInput) => Promise<void>;
  updatePurchaseOrder: (id: string, status: PurchaseOrder["status"]) => Promise<void>;
  setNotificationRead: (id: string, read: boolean) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  addDocuments: (files: { name: string; size: number }[], projectId: string, ownerEmployeeId: string) => Promise<void>;
  closeSafetyReport: (id: string) => Promise<void>;
  createSafetyReport: (input: CreateSafetyReportInput) => Promise<void>;
  updateTimesheetHour: (id: string, day: number, hours: number) => Promise<void>;
  submitTimesheetWeek: (weekStartDate: string) => Promise<void>;
  clearError: () => void;
}

const DemoDataContext = createContext<DemoDataContextValue | null>(null);
const defaultLastUpdated = "2026-05-20T10:30:00.000Z";
const messageFromError = (error: unknown) => error instanceof Error ? error.message : "The demo data operation failed.";

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initialDemoData);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [readyToPersist, setReadyToPersist] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState(defaultLastUpdated);
  const dataRef = useRef(data);
  const queue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    void getDemoSnapshot()
      .then((snapshot) => {
        if (!active) return;
        dataRef.current = snapshot.data;
        setData(snapshot.data);
        setLastUpdated(snapshot.lastUpdated);
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        const message = messageFromError(loadError);
        console.error("Could not load persisted BuildAxis demo data.", loadError);
        setError(message);
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setReadyToPersist(true);
        }
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!readyToPersist) return;
    void saveDemoSnapshot({ data, lastUpdated }).catch((saveError: unknown) => {
      const message = `Could not persist demo changes in this browser: ${messageFromError(saveError)}`;
      console.error(message, saveError);
      setError(message);
    });
  }, [data, lastUpdated, readyToPersist]);

  const mutate = useCallback((operation: (current: DemoDataState) => Promise<DemoDataState>) => {
    const result = queue.current.then(async () => {
      try {
        const updated = await operation(dataRef.current);
        dataRef.current = updated;
        setData(updated);
        setLastUpdated(new Date().toISOString());
        setError(null);
      } catch (operationError: unknown) {
        const message = messageFromError(operationError);
        console.error("BuildAxis demo action failed.", operationError);
        setError(message);
      }
    });
    queue.current = result.then(() => undefined, () => undefined);
    return result;
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const updatedAt = new Date().toISOString();
      await saveDemoSnapshot({ data: dataRef.current, lastUpdated: updatedAt });
      const snapshot = await getDemoSnapshot();
      dataRef.current = snapshot.data;
      setData(snapshot.data);
      setLastUpdated(updatedAt);
      setError(null);
    } catch (refreshError: unknown) {
      const message = `Could not refresh demo data: ${messageFromError(refreshError)}`;
      console.error(message, refreshError);
      setError(message);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);
  const value = useMemo<DemoDataContextValue>(() => ({
    data,
    loading,
    refreshing,
    error,
    lastUpdated,
    refresh,
    createProject: (input) => mutate((state) => createProjectRecord(state, input)),
    createTask: (input) => mutate((state) => createTaskRecord(state, input)),
    updateTask: (id, status) => mutate((state) => updateTaskStatus(state, id, status)),
    removeTask: (id) => mutate((state) => deleteTaskRecord(state, id)),
    createApproval: (input) => mutate((state) => createApprovalRequestRecord(state, input)),
    updateApproval: (id, status) => mutate((state) => updateApprovalStatus(state, id, status)),
    createPurchaseOrder: (input) => mutate((state) => createPurchaseOrderRecord(state, input)),
    updatePurchaseOrder: (id, status) => mutate((state) => updatePurchaseOrderStatus(state, id, status)),
    setNotificationRead: (id, read) => mutate((state) => setNotificationRead(state, id, read)),
    markAllNotificationsRead: () => mutate(markAllNotificationsRead),
    addDocuments: (files, projectId, ownerEmployeeId) => mutate((state) => addDocumentRecords(state, files, projectId, ownerEmployeeId)),
    closeSafetyReport: (id) => mutate((state) => closeSafetyReport(state, id)),
    createSafetyReport: (input) => mutate((state) => createSafetyReportRecord(state, input)),
    updateTimesheetHour: (id, day, hours) => mutate((state) => updateTimesheetHour(state, id, day, hours)),
    submitTimesheetWeek: (weekStartDate) => mutate((state) => submitTimesheetWeek(state, weekStartDate)),
    clearError,
  }), [clearError, data, error, lastUpdated, loading, mutate, refresh, refreshing]);

  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>;
}

export function useDemoData() {
  const context = useContext(DemoDataContext);
  if (!context) throw new Error("useDemoData must be used within a DemoDataProvider.");
  return context;
}
