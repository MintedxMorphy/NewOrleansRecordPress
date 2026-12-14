'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from '@hello-pangea/dnd';
import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Disc3,
  Edit3,
  GripVertical,
  Layers,
  Lock,
  Plus,
  Power,
  RefreshCw,
  Settings2,
  Trash2,
  Unlock,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  DAYS,
  ROLE_LABELS,
  ROLE_LANES,
  SHIFTS,
  STAFF_PALETTE,
  addDaysIso,
  calculateWeekEfficiency,
  cloneWeekAssignments,
  createEmptyWeek,
  formatShortDayDate,
  formatStaffRoles,
  formatWeekRange,
  getMondayIso,
  isMachineSlot,
  normalizeCoverage,
  staffHasRole,
  type DayKey,
  type EfficiencyBoardState,
  type EfficiencyStaffMember,
  type MachineConfig,
  type MachineId,
  type ShiftAssignment,
  type ShiftKey,
  type SlotKey,
  type StaffRole,
  type WeekSchedule,
} from '@/lib/efficiency-board';

type ViewTab = 'all' | 'machines' | 'schedule';
type RosterFilter = 'all' | StaffRole;
type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface Props {
  initialState: EfficiencyBoardState;
  initialWeekStart: string;
}

function makeCellId(slot: SlotKey, day: DayKey, shift: ShiftKey) {
  return `cell:${slot}:${day}:${shift}`;
}

function parseCellId(droppableId: string): { slot: SlotKey; day: DayKey; shift: ShiftKey } | null {
  if (!droppableId.startsWith('cell:')) return null;
  const parts = droppableId.split(':');
  if (parts.length !== 4) return null;
  return {
    slot: parts[1] as SlotKey,
    day: parts[2] as DayKey,
    shift: parts[3] as ShiftKey,
  };
}

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function firstNameFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return name.trim();
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

function slotMeta(slot: SlotKey, machines: MachineConfig[]): { label: string; shortLabel: string; color: string } {
  const machine = machines.find((m) => m.id === slot);
  if (machine) return { label: machine.name, shortLabel: machine.shortName, color: machine.color };
  const lane = ROLE_LANES.find((l) => l.id === slot);
  if (lane) return { label: lane.name, shortLabel: lane.shortName, color: lane.color };
  return { label: slot, shortLabel: slot, color: '#94A3B8' };
}

function formatNumber(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

export function EfficiencyBoardClient({ initialState, initialWeekStart }: Props) {
  const [state, setState] = useState<EfficiencyBoardState>(initialState);
  const [weekStart, setWeekStart] = useState<string>(getMondayIso(initialWeekStart));
  const [editMode, setEditMode] = useState<boolean>(false);
  const [viewTab, setViewTab] = useState<ViewTab>('all');
  const [rosterFilter, setRosterFilter] = useState<RosterFilter>('all');
  const [highlightStaffId, setHighlightStaffId] = useState<string>('');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [saveError, setSaveError] = useState<string>('');

  // Popover / modal states
  const [pickerCell, setPickerCell] = useState<{ slot: SlotKey; day: DayKey; shift: ShiftKey } | null>(null);
  const [editingAssignmentId, setEditingAssignmentId] = useState<string | null>(null);
  const [editingMachineId, setEditingMachineId] = useState<MachineId | null>(null);
  const [machineCapDraft, setMachineCapDraft] = useState<string>('');
  const [rosterModalOpen, setRosterModalOpen] = useState<boolean>(false);
  const [newPersonName, setNewPersonName] = useState<string>('');
  const [newPersonTitle, setNewPersonTitle] = useState<string>('');
  const [newPersonRole, setNewPersonRole] = useState<StaffRole>('press');
  const [newPersonColor, setNewPersonColor] = useState<string>(STAFF_PALETTE[0]);

  const currentMonday = useMemo(() => getMondayIso(), []);
  const saveSeqRef = useRef(0);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const persistState = useCallback(async (nextState: EfficiencyBoardState) => {
    const seq = ++saveSeqRef.current;
    setSaveStatus('saving');
    setSaveError('');
    try {
      const res = await fetch('/api/staff/efficiency', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: nextState }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Save failed (${res.status})`);
      }
      if (seq === saveSeqRef.current) {
        setSaveStatus('saved');
        if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
        savedTimerRef.current = setTimeout(() => {
          setSaveStatus((cur) => (cur === 'saved' ? 'idle' : cur));
        }, 2600);
      }
    } catch (err) {
      if (seq === saveSeqRef.current) {
        setSaveStatus('error');
        setSaveError(err instanceof Error ? err.message : 'Could not save schedule');
      }
    }
  }, []);

  const refreshFromServer = useCallback(async () => {
    try {
      const res = await fetch('/api/staff/efficiency', { cache: 'no-store' });
      const json = await res.json();
      if (res.ok && json.ok && json.state) {
        setState(json.state);
      }
    } catch {
      // Ignore silent background refresh errors
    }
  }, []);

  // Auto-refresh on tab focus when in View Mode so staff always see fresh schedules
  useEffect(() => {
    const onFocus = () => {
      if (!editMode) refreshFromServer();
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [editMode, refreshFromServer]);

  const updateState = useCallback(
    (updater: (prev: EfficiencyBoardState) => EfficiencyBoardState) => {
      setState((prev) => {
        const next: EfficiencyBoardState = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        void persistState(next);
        return next;
      });
    },
    [persistState],
  );

  const currentWeek: WeekSchedule = useMemo(() => {
    return state.weeks[weekStart] || createEmptyWeek(weekStart);
  }, [state.weeks, weekStart]);

  const prevWeekStart = useMemo(() => addDaysIso(weekStart, -7), [weekStart]);
  const prevWeekHasData = (state.weeks[prevWeekStart]?.assignments.length || 0) > 0;

  const staffMap = useMemo(() => {
    const map = new Map<string, EfficiencyStaffMember>();
    for (const s of state.staff) map.set(s.id, s);
    return map;
  }, [state.staff]);

  const activeStaff = useMemo(
    () => state.staff.filter((s) => s.active),
    [state.staff],
  );

  const filteredRoster = useMemo(() => {
    const roleOrder: Record<StaffRole, number> = {
      press: 0,
      qc: 1,
      production: 2,
      shipping: 3,
      operations: 4,
    };
    const base =
      rosterFilter === 'all'
        ? activeStaff
        : activeStaff.filter((s) => staffHasRole(s, rosterFilter));
    return [...base].sort((a, b) => {
      const aPress = staffHasRole(a, 'press') ? 0 : 1;
      const bPress = staffHasRole(b, 'press') ? 0 : 1;
      if (rosterFilter === 'all' && aPress !== bPress) return aPress - bPress;
      if (roleOrder[a.role] !== roleOrder[b.role]) return roleOrder[a.role] - roleOrder[b.role];
      return a.name.localeCompare(b.name);
    });
  }, [activeStaff, rosterFilter]);

  // Close open modals on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPickerCell(null);
        setEditingAssignmentId(null);
        setRosterModalOpen(false);
        setEditingMachineId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const report = useMemo(
    () => calculateWeekEfficiency(state.machines, currentWeek.assignments),
    [state.machines, currentWeek.assignments],
  );

  // Index assignments by cell key for O(1) rendering
  const assignmentsByCell = useMemo(() => {
    const map = new Map<string, ShiftAssignment[]>();
    for (const a of currentWeek.assignments) {
      const k = makeCellId(a.slot, a.day, a.shift);
      const list = map.get(k);
      if (list) list.push(a);
      else map.set(k, [a]);
    }
    return map;
  }, [currentWeek.assignments]);

  // Index assignments by staffId -> day -> ShiftAssignment[] for Person-by-Person schedule table
  const assignmentsByStaffDay = useMemo(() => {
    const map = new Map<string, Record<DayKey, ShiftAssignment[]>>();
    for (const a of currentWeek.assignments) {
      let row = map.get(a.staffId);
      if (!row) {
        row = { mon: [], tue: [], wed: [], thu: [], fri: [] };
        map.set(a.staffId, row);
      }
      row[a.day].push(a);
    }
    // Sort day before night within each day
    for (const row of map.values()) {
      for (const d of DAYS) {
        row[d.key].sort((x, y) => (x.shift === y.shift ? 0 : x.shift === 'day' ? -1 : 1));
      }
    }
    return map;
  }, [currentWeek.assignments]);

  // Helper to update current week
  const updateCurrentWeek = useCallback(
    (fn: (week: WeekSchedule) => WeekSchedule) => {
      updateState((prev) => {
        const existing = prev.weeks[weekStart] || createEmptyWeek(weekStart);
        const nextWeek = {
          ...fn(existing),
          weekStart,
          updatedAt: new Date().toISOString(),
        };
        return {
          ...prev,
          weeks: {
            ...prev.weeks,
            [weekStart]: nextWeek,
          },
        };
      });
    },
    [updateState, weekStart],
  );

  const assignStaffToCell = useCallback(
    (staffId: string, slot: SlotKey, day: DayKey, shift: ShiftKey) => {
      updateCurrentWeek((week) => {
        const alreadyInCell = week.assignments.some(
          (a) => a.staffId === staffId && a.slot === slot && a.day === day && a.shift === shift,
        );
        if (alreadyInCell) return week;
        const nextAsg: ShiftAssignment = {
          id: `asg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          staffId,
          day,
          shift,
          slot,
        };
        return {
          ...week,
          assignments: [...week.assignments, nextAsg],
        };
      });
    },
    [updateCurrentWeek],
  );

  const removeAssignment = useCallback(
    (assignmentId: string) => {
      updateCurrentWeek((week) => ({
        ...week,
        assignments: week.assignments.filter((a) => a.id !== assignmentId),
      }));
      setEditingAssignmentId((cur) => (cur === assignmentId ? null : cur));
    },
    [updateCurrentWeek],
  );

  const patchAssignment = useCallback(
    (assignmentId: string, patch: Partial<Pick<ShiftAssignment, 'coverageRatio' | 'note'>>) => {
      updateCurrentWeek((week) => ({
        ...week,
        assignments: week.assignments.map((a) => {
          if (a.id !== assignmentId) return a;
          const nextCov =
            patch.coverageRatio !== undefined
              ? normalizeCoverage(patch.coverageRatio)
              : a.coverageRatio;
          const nextNote = patch.note !== undefined ? patch.note : a.note;
          return {
            ...a,
            ...(nextCov && nextCov !== 1 ? { coverageRatio: nextCov } : { coverageRatio: undefined }),
            ...(nextNote ? { note: nextNote } : { note: undefined }),
          };
        }),
      }));
    },
    [updateCurrentWeek],
  );

  const fillMonFriForAssignment = useCallback(
    (assignmentId: string) => {
      updateCurrentWeek((week) => {
        const source = week.assignments.find((a) => a.id === assignmentId);
        if (!source) return week;
        const nextList = [...week.assignments];
        for (const d of DAYS) {
          const exists = nextList.some(
            (a) =>
              a.staffId === source.staffId &&
              a.slot === source.slot &&
              a.day === d.key &&
              a.shift === source.shift,
          );
          if (!exists) {
            nextList.push({
              id: `asg-${Date.now()}-${d.key}-${Math.random().toString(36).slice(2, 6)}`,
              staffId: source.staffId,
              day: d.key,
              shift: source.shift,
              slot: source.slot,
              ...(source.coverageRatio ? { coverageRatio: source.coverageRatio } : {}),
              ...(source.note ? { note: source.note } : {}),
            });
          }
        }
        return { ...week, assignments: nextList };
      });
      setEditingAssignmentId(null);
    },
    [updateCurrentWeek],
  );

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      if (!editMode || !result.destination) return;
      const dest = parseCellId(result.destination.droppableId);
      if (!dest) return;

      // Prevent dropping onto an offline machine
      if (isMachineSlot(dest.slot)) {
        const machine = state.machines.find((m) => m.id === dest.slot);
        if (machine && machine.status !== 'online') return;
      }

      if (result.source.droppableId === 'roster-palette') {
        const staffId = result.draggableId.replace(/^palette:/, '');
        if (!staffId) return;
        assignStaffToCell(staffId, dest.slot, dest.day, dest.shift);
        return;
      }

      if (result.source.droppableId === result.destination.droppableId) return;

      const asgId = result.draggableId;
      updateCurrentWeek((week) => {
        const moving = week.assignments.find((a) => a.id === asgId);
        if (!moving) return week;
        const duplicate = week.assignments.some(
          (a) =>
            a.id !== asgId &&
            a.staffId === moving.staffId &&
            a.slot === dest.slot &&
            a.day === dest.day &&
            a.shift === dest.shift,
        );
        if (duplicate) {
          return {
            ...week,
            assignments: week.assignments.filter((a) => a.id !== asgId),
          };
        }
        return {
          ...week,
          assignments: week.assignments.map((a) =>
            a.id === asgId
              ? { ...a, slot: dest.slot, day: dest.day, shift: dest.shift }
              : a,
          ),
        };
      });
    },
    [editMode, state.machines, assignStaffToCell, updateCurrentWeek],
  );

  const toggleMachineStatus = useCallback(
    (machineId: MachineId) => {
      updateState((prev) => ({
        ...prev,
        machines: prev.machines.map((m) =>
          m.id === machineId
            ? { ...m, status: m.status === 'online' ? 'offline' : 'online' }
            : m,
        ),
      }));
    },
    [updateState],
  );

  const saveMachineCapacity = useCallback(
    (machineId: MachineId) => {
      const parsed = Number(machineCapDraft.replace(/[^0-9]/g, ''));
      if (!Number.isFinite(parsed) || parsed < 100 || parsed > 50000) {
        setEditingMachineId(null);
        return;
      }
      updateState((prev) => ({
        ...prev,
        machines: prev.machines.map((m) =>
          m.id === machineId ? { ...m, weeklyCapacity: Math.round(parsed) } : m,
        ),
      }));
      setEditingMachineId(null);
    },
    [machineCapDraft, updateState],
  );

  const handleCopyPreviousWeek = useCallback(() => {
    const prevWeek = state.weeks[prevWeekStart];
    if (!prevWeek || prevWeek.assignments.length === 0) return;
    if (
      currentWeek.assignments.length > 0 &&
      !window.confirm(
        `Replace the ${currentWeek.assignments.length} shift(s) currently scheduled for ${formatWeekRange(weekStart)} with last week's schedule (${prevWeek.assignments.length} shifts)?`,
      )
    ) {
      return;
    }
    const cloned = cloneWeekAssignments(prevWeek, weekStart);
    updateState((prev) => ({
      ...prev,
      weeks: {
        ...prev.weeks,
        [weekStart]: cloned,
      },
    }));
  }, [state.weeks, prevWeekStart, currentWeek.assignments.length, weekStart, updateState]);

  const handleClearWeek = useCallback(() => {
    if (currentWeek.assignments.length === 0) return;
    if (
      !window.confirm(
        `Clear all ${currentWeek.assignments.length} scheduled shift(s) for ${formatWeekRange(weekStart)}?`,
      )
    ) {
      return;
    }
    updateCurrentWeek((week) => ({ ...week, assignments: [] }));
  }, [currentWeek.assignments.length, weekStart, updateCurrentWeek]);

  const handleAddPerson = useCallback(() => {
    const name = newPersonName.trim();
    if (!name) return;
    const baseId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'staff';
    let id = baseId;
    let i = 2;
    while (state.staff.some((s) => s.id === id)) {
      id = `${baseId}-${i++}`;
    }
    const member: EfficiencyStaffMember = {
      id,
      name,
      role: newPersonRole,
      title: newPersonTitle.trim() || ROLE_LABELS[newPersonRole].label,
      color: newPersonColor,
      active: true,
    };
    updateState((prev) => ({
      ...prev,
      staff: [...prev.staff, member],
    }));
    setNewPersonName('');
    setNewPersonTitle('');
    setNewPersonColor(STAFF_PALETTE[(state.staff.length + 1) % STAFF_PALETTE.length]);
  }, [newPersonName, newPersonRole, newPersonTitle, newPersonColor, state.staff, updateState]);

  const toggleStaffActive = useCallback(
    (staffId: string) => {
      updateState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) => (s.id === staffId ? { ...s, active: !s.active } : s)),
      }));
    },
    [updateState],
  );

  const updateStaffRole = useCallback(
    (staffId: string, role: StaffRole) => {
      updateState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) => {
          if (s.id !== staffId) return s;
          const extraRoles = (s.extraRoles || []).filter((r) => r !== role);
          return {
            ...s,
            role,
            ...(extraRoles.length > 0 ? { extraRoles } : { extraRoles: undefined }),
          };
        }),
      }));
    },
    [updateState],
  );

  const toggleStaffExtraRole = useCallback(
    (staffId: string, role: StaffRole) => {
      updateState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) => {
          if (s.id !== staffId || s.role === role) return s;
          const current = s.extraRoles || [];
          const nextExtra = current.includes(role)
            ? current.filter((r) => r !== role)
            : [...current, role];
          return {
            ...s,
            ...(nextExtra.length > 0 ? { extraRoles: nextExtra } : { extraRoles: undefined }),
          };
        }),
      }));
    },
    [updateState],
  );

  const editingAssignment = useMemo(
    () => currentWeek.assignments.find((a) => a.id === editingAssignmentId) || null,
    [currentWeek.assignments, editingAssignmentId],
  );

  // Ordered staff rows for the Person-by-Person Team Schedule table:
  // scheduled staff first (sorted by Press -> QC -> Production -> Shipping -> Ops, then hours desc), then unscheduled active staff
  const teamScheduleRows = useMemo(() => {
    const roleOrder: Record<StaffRole, number> = {
      press: 0,
      qc: 1,
      production: 2,
      shipping: 3,
      operations: 4,
    };
    const scheduledIds = new Set(currentWeek.assignments.map((a) => a.staffId));
    const list = state.staff.filter((s) => s.active || scheduledIds.has(s.id));
    return [...list].sort((a, b) => {
      const aHas = scheduledIds.has(a.id) ? 0 : 1;
      const bHas = scheduledIds.has(b.id) ? 0 : 1;
      if (aHas !== bHas) return aHas - bHas;
      if (roleOrder[a.role] !== roleOrder[b.role]) return roleOrder[a.role] - roleOrder[b.role];
      const aH = report.byStaff[a.id]?.totalHours || 0;
      const bH = report.byStaff[b.id]?.totalHours || 0;
      if (bH !== aH) return bH - aH;
      return a.name.localeCompare(b.name);
    });
  }, [state.staff, currentWeek.assignments, report.byStaff]);

  // Sorted staff candidates for Quick-Assign Picker
  const pickerStaffOptions = useMemo(() => {
    if (!pickerCell) return activeStaff;
    const preferredRole: StaffRole = isMachineSlot(pickerCell.slot)
      ? 'press'
      : (pickerCell.slot as StaffRole);
    return [...activeStaff].sort((a, b) => {
      const aPref = staffHasRole(a, preferredRole) ? 0 : 1;
      const bPref = staffHasRole(b, preferredRole) ? 0 : 1;
      if (aPref !== bPref) return aPref - bPref;
      return a.name.localeCompare(b.name);
    });
  }, [activeStaff, pickerCell]);

  // Render an assignment card inside a grid cell
  const renderAssignmentCard = (asg: ShiftAssignment, index: number) => {
    const person = staffMap.get(asg.staffId);
    const name = person?.name || asg.staffId;
    const color = person?.color || '#5DCAA5';
    const cov = normalizeCoverage(asg.coverageRatio);
    const slotCount = report.staffSlotCounts[`${asg.staffId}:${asg.day}:${asg.shift}`] || 1;
    const isHighlighted = highlightStaffId && highlightStaffId === asg.staffId;
    const isDimmed = Boolean(highlightStaffId && highlightStaffId !== asg.staffId);

    return (
      <Draggable
        key={asg.id}
        draggableId={asg.id}
        index={index}
        isDragDisabled={!editMode}
      >
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...(editMode ? provided.dragHandleProps : {})}
            onClick={(e) => {
              if (!editMode) {
                setHighlightStaffId((cur) => (cur === asg.staffId ? '' : asg.staffId));
                return;
              }
              e.stopPropagation();
              setEditingAssignmentId(asg.id);
            }}
            className={`eff-card${snapshot.isDragging ? ' dragging' : ''}${isHighlighted ? ' highlighted' : ''}${isDimmed ? ' dimmed' : ''}${editMode ? ' editable' : ''}`}
            style={{
              ...provided.draggableProps.style,
              borderLeftColor: color,
            }}
            title={
              editMode
                ? `${name} — drag to move, click to edit hours/note or fill Mon–Fri`
                : `${name}${asg.note ? ` · ${asg.note}` : ''} — click to highlight all shifts`
            }
          >
            <div className="eff-card-top">
              {editMode && <GripVertical size={13} className="eff-grip" />}
              <span className="eff-avatar" style={{ background: `${color}22`, color, borderColor: `${color}55` }}>
                {initialsFor(name)}
              </span>
              <span className="eff-card-name">{firstNameFor(name)}</span>
              {slotCount > 1 && (
                <span
                  className="eff-multi-badge"
                  title={`${name} is assigned to ${slotCount} stations on this shift`}
                >
                  {slotCount}×
                </span>
              )}
              {cov < 1 && (
                <span className="eff-cov-badge">{Math.round(cov * 8)}h</span>
              )}
              {editMode && (
                <button
                  type="button"
                  className="eff-card-x"
                  aria-label={`Remove ${name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAssignment(asg.id);
                  }}
                >
                  <X size={12} />
                </button>
              )}
            </div>
            {asg.note && <div className="eff-card-note">{asg.note}</div>}
          </div>
        )}
      </Draggable>
    );
  };

  // Render a Droppable grid cell for any machine or role lane
  const renderGridCell = (
    slot: SlotKey,
    day: DayKey,
    shift: ShiftKey,
    offline = false,
    accentColor = '#5DCAA5',
  ) => {
    const cellId = makeCellId(slot, day, shift);
    const items = assignmentsByCell.get(cellId) || [];

    if (offline) {
      return (
        <div key={cellId} className="eff-cell offline">
          <span className="eff-offline-dash">Offline</span>
        </div>
      );
    }

    return (
      <Droppable key={cellId} droppableId={cellId} isDropDisabled={!editMode}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`eff-cell${snapshot.isDraggingOver ? ' drag-over' : ''}${items.length === 0 ? ' empty' : ''}`}
            style={
              snapshot.isDraggingOver
                ? { borderColor: accentColor, background: `${accentColor}14` }
                : undefined
            }
          >
            <div className="eff-cell-items">
              {items.map((asg, idx) => renderAssignmentCard(asg, idx))}
              {provided.placeholder}
            </div>
            {editMode ? (
              <button
                type="button"
                className="eff-cell-add"
                onClick={() => setPickerCell({ slot, day, shift })}
                title="Assign staff member"
              >
                <Plus size={12} />
                {items.length === 0 ? 'Assign' : ''}
              </button>
            ) : (
              items.length === 0 && <div className="eff-cell-open">Open</div>
            )}
          </div>
        )}
      </Droppable>
    );
  };

  const efficiencyTone =
    report.plantEfficiencyPct >= 75
      ? '#5DCAA5'
      : report.plantEfficiencyPct >= 50
        ? '#6EC6FF'
        : report.plantEfficiencyPct >= 25
          ? '#F59E0B'
          : '#FF7A59';

  return (
    <>
      <style>{`
        .eff-wrap {
          max-width: 1520px;
          margin: 0 auto;
          padding: 24px 24px 64px;
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          color: #edeae2;
        }
        .eff-mono {
          font-family: 'Space Mono', ui-monospace, SFMono-Regular, monospace;
        }
        /* Top bar */
        .eff-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 20px;
        }
        .eff-title-block h1 {
          margin: 0;
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #f4f2ec;
        }
        .eff-subtitle {
          color: #9698a1;
          font-size: 14px;
          margin-top: 3px;
        }
        .eff-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }
        .eff-week-nav {
          display: inline-flex;
          align-items: center;
          background: #14161b;
          border: 1px solid #2a2c33;
          border-radius: 10px;
          padding: 4px;
          gap: 4px;
        }
        .eff-icon-btn {
          background: transparent;
          border: 1px solid transparent;
          color: #d2d0c3;
          border-radius: 7px;
          padding: 7px 9px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background .15s, border-color .15s, color .15s;
        }
        .eff-icon-btn:hover {
          background: #1e2129;
          border-color: #343844;
          color: #fff;
        }
        .eff-week-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0 10px;
          font-weight: 700;
          font-size: 14px;
          color: #f4f2ec;
          white-space: nowrap;
        }
        .eff-this-week-pill {
          font-size: 11px;
          font-weight: 700;
          background: rgba(93, 202, 165, 0.14);
          color: #5DCAA5;
          border: 1px solid rgba(93, 202, 165, 0.35);
          border-radius: 999px;
          padding: 2px 8px;
        }
        .eff-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border-radius: 10px;
          border: 1px solid #2a2c33;
          background: #14161b;
          color: #e4e2d8;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          padding: 9px 14px;
          cursor: pointer;
          white-space: nowrap;
          transition: background .15s, border-color .15s, transform .1s;
        }
        .eff-btn:hover:not(:disabled) {
          background: #1d2028;
          border-color: #3d424f;
        }
        .eff-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .eff-btn.primary {
          background: #0a1a15;
          border-color: #1f7d5b;
          color: #5DCAA5;
          box-shadow: 0 0 0 1px rgba(93,202,165,.15);
        }
        .eff-btn.primary:hover:not(:disabled) {
          background: #0f2920;
          border-color: #31a57a;
        }
        .eff-btn.editing {
          background: #5DCAA5;
          border-color: #5DCAA5;
          color: #08130f;
        }
        .eff-btn.editing:hover:not(:disabled) {
          background: #73d7b4;
        }
        .eff-btn.danger {
          color: #ff8c7a;
          border-color: rgba(255, 122, 89, 0.35);
        }
        .eff-btn.danger:hover:not(:disabled) {
          background: rgba(255, 122, 89, 0.12);
          border-color: rgba(255, 122, 89, 0.6);
        }
        .eff-select {
          background: #14161b;
          border: 1px solid #2a2c33;
          color: #e4e2d8;
          border-radius: 10px;
          padding: 9px 12px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }
        .eff-save-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          padding: 6px 10px;
          border-radius: 999px;
          border: 1px solid #2a2c33;
          background: #14161b;
          color: #9ca3af;
        }
        .eff-save-pill.saved {
          color: #5DCAA5;
          border-color: rgba(93,202,165,0.4);
          background: rgba(93,202,165,0.08);
        }
        .eff-save-pill.error {
          color: #ff8c7a;
          border-color: rgba(255,122,89,0.5);
          background: rgba(255,122,89,0.1);
        }

        /* Hero Efficiency Card */
        .eff-hero {
          background: linear-gradient(180deg, #161921 0%, #12141a 100%);
          border: 1px solid #2a2c33;
          border-radius: 16px;
          padding: 22px 24px;
          margin-bottom: 18px;
          box-shadow: 0 12px 32px rgba(0,0,0,0.28);
        }
        .eff-hero-top {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 16px;
        }
        .eff-score-wrap {
          display: flex;
          align-items: baseline;
          gap: 14px;
          flex-wrap: wrap;
        }
        .eff-score-eyebrow {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8f93a0;
          margin-bottom: 4px;
        }
        .eff-score-num {
          font-size: 54px;
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.03em;
        }
        .eff-score-denom {
          font-size: 20px;
          font-weight: 700;
          color: #6b7080;
        }
        .eff-hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
        }
        .eff-stat {
          background: #0e1015;
          border: 1px solid #232630;
          border-radius: 12px;
          padding: 10px 16px;
          min-width: 155px;
        }
        .eff-stat-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #878b97;
        }
        .eff-stat-val {
          font-size: 20px;
          font-weight: 700;
          color: #f4f2ec;
          margin-top: 2px;
        }
        .eff-stat-sub {
          font-size: 12px;
          color: #878b97;
          margin-top: 1px;
        }

        /* Proportional 1–100 Efficiency Bar */
        .eff-bar-section {
          margin-bottom: 18px;
        }
        .eff-bar-track {
          position: relative;
          height: 30px;
          border-radius: 10px;
          background: #0a0c10;
          border: 1px solid #292d38;
          overflow: hidden;
          display: flex;
        }
        .eff-bar-segment {
          height: 100%;
          transition: width 0.35s cubic-bezier(.22,1,.36,1);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .eff-bar-segment-label {
          font-size: 11px;
          font-weight: 800;
          color: #080b10;
          white-space: nowrap;
          padding: 0 6px;
        }
        .eff-bar-offline-zone {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          background: repeating-linear-gradient(
            -45deg,
            rgba(255,255,255,0.03),
            rgba(255,255,255,0.03) 6px,
            rgba(0,0,0,0.22) 6px,
            rgba(0,0,0,0.22) 12px
          );
          border-left: 2px dashed rgba(245, 158, 11, 0.7);
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .eff-bar-offline-tag {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #f5b942;
          background: rgba(10,12,16,0.82);
          padding: 2px 7px;
          border-radius: 4px;
          white-space: nowrap;
        }
        .eff-bar-ticks {
          display: flex;
          justify-content: space-between;
          margin-top: 6px;
          font-size: 11px;
          color: #707482;
        }
        .eff-bar-legend {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 10px;
          font-size: 12px;
          color: #a5a8b3;
        }
        .eff-legend-items {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }
        .eff-legend-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .eff-dot {
          width: 9px;
          height: 9px;
          border-radius: 999px;
          display: inline-block;
        }

        /* 3 Machine Cards */
        .eff-machines-strip {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }
        .eff-machine-card {
          background: #0e1015;
          border: 1px solid #242833;
          border-radius: 12px;
          padding: 13px 15px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .eff-machine-card.offline {
          border-style: dashed;
          border-color: #363946;
          opacity: 0.85;
        }
        .eff-machine-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
        }
        .eff-machine-name {
          font-size: 15px;
          font-weight: 800;
          color: #f4f2ec;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .eff-machine-sub {
          font-size: 12px;
          color: #848896;
          margin-top: 2px;
        }
        .eff-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 4px 9px;
          border-radius: 999px;
          border: 1px solid transparent;
          background: transparent;
          font-family: inherit;
        }
        .eff-status-badge.online {
          color: #5DCAA5;
          background: rgba(93,202,165,0.12);
          border-color: rgba(93,202,165,0.35);
        }
        .eff-status-badge.offline {
          color: #F59E0B;
          background: rgba(245,158,11,0.12);
          border-color: rgba(245,158,11,0.35);
        }
        .eff-status-badge.clickable {
          cursor: pointer;
        }
        .eff-status-badge.clickable:hover {
          filter: brightness(1.15);
        }
        .eff-machine-nums {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 8px;
          font-size: 12px;
          color: #a6a9b4;
        }
        .eff-mini-track {
          height: 6px;
          border-radius: 999px;
          background: #1b1e27;
          overflow: hidden;
        }
        .eff-mini-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 0.3s ease;
        }
        .eff-cap-edit-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 2px;
        }
        .eff-cap-input {
          width: 90px;
          background: #181b24;
          border: 1px solid #3c4252;
          color: #f4f2ec;
          border-radius: 6px;
          padding: 4px 7px;
          font-size: 12px;
        }

        /* Toolbar & View Tabs */
        .eff-subbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
        }
        .eff-tabs {
          display: inline-flex;
          background: #14161b;
          border: 1px solid #2a2c33;
          border-radius: 10px;
          padding: 4px;
          gap: 4px;
        }
        .eff-tab {
          background: transparent;
          border: 1px solid transparent;
          color: #9c9fa9;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          padding: 7px 14px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .eff-tab.active {
          background: #0a1a15;
          border-color: #1f7d5b;
          color: #5DCAA5;
        }
        .eff-week-note-bar {
          flex: 1;
          min-width: 240px;
          max-width: 520px;
        }
        .eff-week-note-input {
          width: 100%;
          background: #14161b;
          border: 1px solid #2a2c33;
          border-radius: 10px;
          padding: 8px 12px;
          color: #e4e2d8;
          font-family: inherit;
          font-size: 13px;
        }
        .eff-week-note-display {
          background: rgba(201,168,76,0.1);
          border: 1px solid rgba(201,168,76,0.3);
          color: #e9d28d;
          border-radius: 10px;
          padding: 8px 13px;
          font-size: 13px;
        }

        /* Sticky Draggable Roster Dock (Edit Mode) */
        .eff-roster-dock {
          position: sticky;
          top: 96px;
          z-index: 40;
          background: rgba(17, 19, 25, 0.96);
          backdrop-filter: blur(10px);
          border: 1px solid #2e6b54;
          box-shadow: 0 12px 28px rgba(0,0,0,0.45);
          border-radius: 14px;
          padding: 12px 14px;
          margin-bottom: 18px;
        }
        .eff-roster-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 10px;
        }
        .eff-roster-title {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #5DCAA5;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .eff-roster-hint {
          font-size: 12px;
          font-weight: 500;
          text-transform: none;
          letter-spacing: 0;
          color: #9ba0ad;
        }
        .eff-filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .eff-pill {
          border: 1px solid #2a2d38;
          background: #151820;
          color: #a4a8b4;
          border-radius: 999px;
          padding: 4px 10px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        .eff-pill.active {
          background: #0a1a15;
          border-color: #1f7d5b;
          color: #5DCAA5;
        }
        .eff-roster-strip {
          display: flex;
          flex-wrap: nowrap;
          overflow-x: auto;
          gap: 8px;
          padding-bottom: 4px;
        }
        .eff-roster-strip::-webkit-scrollbar {
          height: 6px;
        }
        .eff-roster-strip::-webkit-scrollbar-thumb {
          background: #2c303d;
          border-radius: 999px;
        }
        .eff-roster-chip {
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #1a1e28;
          border: 1px solid #2e3342;
          border-left-width: 3px;
          border-radius: 10px;
          padding: 7px 11px;
          cursor: grab;
          user-select: none;
          transition: background .12s, border-color .12s, box-shadow .12s;
        }
        .eff-roster-chip:hover {
          background: #222735;
          border-color: #464e64;
        }
        .eff-roster-chip.dragging {
          box-shadow: 0 12px 28px rgba(0,0,0,0.55);
          background: #252b3b;
        }
        .eff-roster-chip-meta {
          display: flex;
          flex-direction: column;
          line-height: 1.15;
        }
        .eff-roster-chip-name {
          font-size: 13px;
          font-weight: 700;
          color: #f4f2ec;
          white-space: nowrap;
        }
        .eff-roster-chip-role {
          font-size: 10px;
          color: #8f94a3;
          white-space: nowrap;
        }
        .eff-hours-pill {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 6px;
          background: #0e1016;
          color: #b5b9c5;
          border: 1px solid #282c38;
        }
        .eff-hours-pill.over {
          color: #ff9c7a;
          border-color: rgba(255,122,89,0.45);
          background: rgba(255,122,89,0.12);
        }

        /* Section Panels */
        .eff-section {
          background: #14161b;
          border: 1px solid #262933;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 20px;
        }
        .eff-section-head {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 15px 18px;
          border-bottom: 1px solid #242731;
          background: #111318;
        }
        .eff-section-title {
          font-size: 17px;
          font-weight: 800;
          color: #f4f2ec;
          display: flex;
          align-items: center;
          gap: 9px;
        }
        .eff-section-sub {
          font-size: 12px;
          color: #8b909e;
        }

        /* Matrix Table */
        .eff-matrix-scroll {
          overflow-x: auto;
        }
        .eff-matrix {
          width: 100%;
          min-width: 860px;
          border-collapse: collapse;
          table-layout: fixed;
        }
        .eff-matrix th {
          text-align: left;
          padding: 11px 12px;
          background: #101217;
          border-bottom: 1px solid #262933;
          border-right: 1px solid #1e212a;
          vertical-align: top;
        }
        .eff-matrix th:last-child {
          border-right: none;
        }
        .eff-matrix td {
          padding: 8px;
          border-bottom: 1px solid #1f222c;
          border-right: 1px solid #1c1f28;
          vertical-align: top;
        }
        .eff-matrix td:last-child {
          border-right: none;
        }
        .eff-col-label {
          width: 195px;
        }
        .eff-day-head-top {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 6px;
        }
        .eff-day-name {
          font-size: 14px;
          font-weight: 800;
          color: #f4f2ec;
        }
        .eff-day-date {
          font-size: 11px;
          color: #828794;
        }
        .eff-day-metrics {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          margin-top: 5px;
          font-size: 11px;
          color: #9ba0ad;
        }
        .eff-day-mini-bar {
          height: 4px;
          border-radius: 999px;
          background: #1f232e;
          margin-top: 5px;
          overflow: hidden;
        }
        .eff-day-mini-fill {
          height: 100%;
          border-radius: 999px;
          background: #5DCAA5;
          transition: width .3s ease;
        }

        /* Machine group separator row */
        .eff-group-row td {
          background: #11141c;
          padding: 9px 14px;
          border-top: 2px solid #272b37;
          border-bottom: 1px solid #252936;
        }
        .eff-group-banner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .eff-group-left {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 800;
          color: #f4f2ec;
        }
        .eff-group-right {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: #9ca1ae;
        }
        .eff-shift-label-cell {
          background: #111319;
          padding: 10px 12px !important;
        }
        .eff-shift-name {
          font-size: 13px;
          font-weight: 800;
          color: #e6e4dc;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .eff-shift-time {
          font-size: 11px;
          color: #838896;
          margin-top: 2px;
        }

        /* Droppable Cell & Cards */
        .eff-cell {
          min-height: 62px;
          border-radius: 10px;
          border: 1px dashed transparent;
          background: #0e1015;
          padding: 6px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 5px;
          transition: background .15s, border-color .15s;
        }
        .eff-cell.empty {
          border-color: #21242e;
        }
        .eff-cell.drag-over {
          border-style: solid;
        }
        .eff-cell.offline {
          background: repeating-linear-gradient(
            -45deg,
            #0c0e13,
            #0c0e13 6px,
            #11141c 6px,
            #11141c 12px
          );
          border: 1px dashed #252834;
          align-items: center;
          justify-content: center;
        }
        .eff-offline-dash {
          font-size: 11px;
          font-weight: 700;
          color: #5b6070;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .eff-cell-items {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-height: 4px;
        }
        .eff-cell-open {
          font-size: 11px;
          color: #4b5060;
          text-align: center;
          padding: 12px 0;
          font-weight: 600;
        }
        .eff-cell-add {
          width: 100%;
          border: 1px dashed #2c303e;
          background: transparent;
          color: #7d8394;
          border-radius: 7px;
          padding: 4px 6px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          cursor: pointer;
          transition: color .12s, border-color .12s, background .12s;
        }
        .eff-cell-add:hover {
          color: #5DCAA5;
          border-color: rgba(93,202,165,0.5);
          background: rgba(93,202,165,0.06);
        }
        .eff-card {
          background: #191d27;
          border: 1px solid #2b303e;
          border-left-width: 3px;
          border-radius: 8px;
          padding: 6px 8px;
          cursor: pointer;
          transition: transform .1s, box-shadow .12s, opacity .15s, border-color .15s;
        }
        .eff-card.editable {
          cursor: grab;
        }
        .eff-card:hover {
          border-color: #444c63;
          background: #1f2431;
        }
        .eff-card.dragging {
          box-shadow: 0 12px 26px rgba(0,0,0,0.55);
          background: #252b3b;
        }
        .eff-card.highlighted {
          box-shadow: 0 0 0 2px #5DCAA5, 0 6px 16px rgba(93,202,165,0.22);
          background: #132822;
        }
        .eff-card.dimmed {
          opacity: 0.28;
        }
        .eff-card-top {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
        }
        .eff-grip {
          color: #666c7e;
          flex-shrink: 0;
        }
        .eff-avatar {
          width: 21px;
          height: 21px;
          border-radius: 999px;
          border: 1px solid;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 800;
          flex-shrink: 0;
        }
        .eff-card-name {
          font-size: 12px;
          font-weight: 700;
          color: #f4f2ec;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          flex: 1;
        }
        .eff-multi-badge {
          font-size: 10px;
          font-weight: 800;
          color: #F59E0B;
          background: rgba(245,158,11,0.16);
          border: 1px solid rgba(245,158,11,0.4);
          border-radius: 5px;
          padding: 0 4px;
          flex-shrink: 0;
        }
        .eff-cov-badge {
          font-size: 10px;
          font-weight: 700;
          color: #a5b4fc;
          background: rgba(129,140,248,0.16);
          border-radius: 5px;
          padding: 0 4px;
          flex-shrink: 0;
        }
        .eff-card-x {
          background: transparent;
          border: none;
          color: #777d8e;
          padding: 2px;
          cursor: pointer;
          border-radius: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .eff-card-x:hover {
          color: #ff8c7a;
          background: rgba(255,122,89,0.14);
        }
        .eff-card-note {
          font-size: 10px;
          color: #9ba0ad;
          margin-top: 3px;
          padding-left: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Person-by-Person Team Schedule Table */
        .eff-team-table {
          width: 100%;
          min-width: 820px;
          border-collapse: collapse;
        }
        .eff-team-table th {
          text-align: left;
          padding: 10px 12px;
          font-size: 12px;
          font-weight: 800;
          color: #a2a7b4;
          background: #101217;
          border-bottom: 1px solid #242731;
        }
        .eff-team-table td {
          padding: 10px 12px;
          border-bottom: 1px solid #1e212b;
          vertical-align: top;
        }
        .eff-team-table tr.highlighted {
          background: rgba(93, 202, 165, 0.08);
        }
        .eff-team-table tr.dimmed {
          opacity: 0.35;
        }
        .eff-person-cell {
          display: flex;
          align-items: center;
          gap: 9px;
          cursor: pointer;
        }
        .eff-person-name {
          font-size: 13px;
          font-weight: 700;
          color: #f4f2ec;
        }
        .eff-person-sub {
          font-size: 11px;
          color: #848896;
        }
        .eff-shift-pill-list {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .eff-shift-pill {
          display: inline-flex;
          flex-direction: column;
          gap: 1px;
          background: #0e1016;
          border: 1px solid #272b37;
          border-left-width: 3px;
          border-radius: 7px;
          padding: 4px 7px;
          font-size: 11px;
        }
        .eff-shift-pill-top {
          font-weight: 800;
          color: #f0eee7;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }
        .eff-shift-pill-sub {
          font-size: 10px;
          color: #9398a6;
        }
        .eff-off-dash {
          color: #414654;
          font-size: 12px;
        }

        /* Modal Backdrop */
        .eff-modal-bg {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.72);
          backdrop-filter: blur(4px);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .eff-modal {
          width: 100%;
          max-width: 480px;
          max-height: 86vh;
          overflow-y: auto;
          background: #141720;
          border: 1px solid #2e3342;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 24px 60px rgba(0,0,0,0.65);
        }
        .eff-modal-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }
        .eff-modal-title {
          font-size: 17px;
          font-weight: 800;
          color: #f4f2ec;
        }
        .eff-picker-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .eff-picker-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          text-align: left;
          background: #0e1016;
          border: 1px solid #262a36;
          border-left-width: 3px;
          border-radius: 10px;
          padding: 9px 12px;
          color: #f4f2ec;
          cursor: pointer;
          font-family: inherit;
        }
        .eff-picker-item:hover {
          background: #1a1f2c;
          border-color: #3f4659;
        }
        .eff-form-row {
          margin-bottom: 12px;
        }
        .eff-form-label {
          display: block;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #8f94a3;
          margin-bottom: 6px;
        }
        .eff-input {
          width: 100%;
          background: #0e1016;
          border: 1px solid #2c3140;
          border-radius: 9px;
          padding: 9px 11px;
          color: #f4f2ec;
          font-family: inherit;
          font-size: 14px;
          box-sizing: border-box;
        }
        .eff-cov-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 6px;
        }
        .eff-cov-btn {
          background: #0e1016;
          border: 1px solid #2c3140;
          color: #b5b9c5;
          border-radius: 8px;
          padding: 8px 6px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        .eff-cov-btn.active {
          background: #0a1a15;
          border-color: #5DCAA5;
          color: #5DCAA5;
        }
        .eff-color-swatches {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }
        .eff-swatch {
          width: 24px;
          height: 24px;
          border-radius: 999px;
          border: 2px solid transparent;
          cursor: pointer;
        }
        .eff-swatch.active {
          border-color: #fff;
          transform: scale(1.1);
        }
        .eff-roster-manage-list {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-top: 14px;
        }
        .eff-roster-manage-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          background: #0e1016;
          border: 1px solid #252936;
          border-radius: 10px;
          padding: 8px 10px;
        }
        .eff-roster-manage-row.inactive {
          opacity: 0.5;
        }

        @media (max-width: 1020px) {
          .eff-machines-strip {
            grid-template-columns: 1fr;
          }
          .eff-roster-dock {
            top: 66px;
          }
        }
        @media (max-width: 720px) {
          .eff-wrap {
            padding: 14px 12px 48px;
          }
          .eff-title-block h1 {
            font-size: 25px;
          }
          .eff-score-num {
            font-size: 42px;
          }
          .eff-hero {
            padding: 16px;
          }
          .eff-stat {
            flex: 1 1 130px;
            min-width: 130px;
          }
        }
      `}</style>

      <div className="eff-wrap">
        {/* Top Header & Week Navigator */}
        <header className="eff-header">
          <div className="eff-title-block">
            <h1>Efficiency Board</h1>
            <div className="eff-subtitle">
              3-Machine Press Matrix · Proportional 1–100 Output Bar · Weekly Staff Schedule
            </div>
          </div>

          <div className="eff-controls">
            {/* Week Switcher */}
            <div className="eff-week-nav">
              <button
                type="button"
                className="eff-icon-btn"
                onClick={() => setWeekStart((w) => addDaysIso(w, -7))}
                title="Previous week"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="eff-week-label">
                <Calendar size={14} style={{ color: '#5DCAA5' }} />
                <span>{formatWeekRange(weekStart)}</span>
                {weekStart === currentMonday ? (
                  <span className="eff-this-week-pill">This Week</span>
                ) : (
                  <button
                    type="button"
                    className="eff-pill"
                    onClick={() => setWeekStart(currentMonday)}
                    style={{ fontSize: 11, padding: '2px 7px' }}
                  >
                    Today
                  </button>
                )}
              </div>
              <button
                type="button"
                className="eff-icon-btn"
                onClick={() => setWeekStart((w) => addDaysIso(w, 7))}
                title="Next week"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Highlight Person filter (great for staff viewing their own shifts!) */}
            <select
              className="eff-select"
              value={highlightStaffId}
              onChange={(e) => setHighlightStaffId(e.target.value)}
              aria-label="Highlight staff member"
            >
              <option value="">All Staff</option>
              {activeStaff.map((s) => (
                <option key={s.id} value={s.id}>
                  Highlight: {s.name}
                </option>
              ))}
            </select>

            {/* Save indicator */}
            {saveStatus !== 'idle' && (
              <div
                className={`eff-save-pill${saveStatus === 'saved' ? ' saved' : saveStatus === 'error' ? ' error' : ''}`}
              >
                {saveStatus === 'saving' && (
                  <>
                    <RefreshCw size={12} className="animate-spin" />
                    Saving...
                  </>
                )}
                {saveStatus === 'saved' && (
                  <>
                    <Check size={12} />
                    Saved
                  </>
                )}
                {saveStatus === 'error' && (
                  <>
                    <AlertTriangle size={12} />
                    {saveError || 'Save failed'}
                  </>
                )}
              </div>
            )}

            {/* Edit Mode Toggle */}
            <button
              type="button"
              className={`eff-btn ${editMode ? 'editing' : 'primary'}`}
              onClick={() => {
                setEditMode((v) => !v);
                setPickerCell(null);
                setEditingAssignmentId(null);
                setEditingMachineId(null);
              }}
            >
              {editMode ? (
                <>
                  <Unlock size={14} />
                  Done Editing
                </>
              ) : (
                <>
                  <Lock size={14} />
                  Edit Schedule
                </>
              )}
            </button>
          </div>
        </header>

        {/* Hero 1–100 Efficiency Bar & 3 Machine Cards */}
        <section className="eff-hero">
          <div className="eff-hero-top">
            <div>
              <div className="eff-score-eyebrow">Weekly Plant Efficiency Score</div>
              <div className="eff-score-wrap">
                <span className="eff-score-num eff-mono" style={{ color: efficiencyTone }}>
                  {report.plantEfficiencyPct}
                </span>
                <span className="eff-score-denom eff-mono">/ 100</span>
                <span
                  style={{
                    fontSize: 13,
                    color: '#a3a7b5',
                    marginLeft: 4,
                  }}
                >
                  {report.activeCeilingPct < 100 ? (
                    <>
                      <strong style={{ color: '#f4f2ec' }}>{report.activeEfficiencyPct}%</strong> of{' '}
                      active machines ({report.activeCeilingPct}% plant ceiling with offline platen)
                    </>
                  ) : (
                    <>All 3 presses online · full 100% plant capacity unlocked</>
                  )}
                </span>
              </div>
            </div>

            <div className="eff-hero-stats">
              <div className="eff-stat">
                <div className="eff-stat-label">Projected Output</div>
                <div className="eff-stat-val eff-mono">
                  {formatNumber(report.totalScheduledRecords)}
                </div>
                <div className="eff-stat-sub">
                  of {formatNumber(report.fullPlantCapacity)}/wk full ({formatNumber(report.activePlantCapacity)} active)
                </div>
              </div>
              <div className="eff-stat">
                <div className="eff-stat-label">Active Machine Use</div>
                <div className="eff-stat-val eff-mono" style={{ color: '#5DCAA5' }}>
                  {report.activeEfficiencyPct}%
                </div>
                <div className="eff-stat-sub">
                  {report.coveredActivePressSlots} / {report.totalActivePressSlots} online press shifts
                </div>
              </div>
              <div className="eff-stat">
                <div className="eff-stat-label">Total Plant Slots</div>
                <div className="eff-stat-val eff-mono">
                  {report.coveredActivePressSlots} / {report.totalPlantPressSlots}
                </div>
                <div className="eff-stat-sub">Mon–Fri · Day &amp; Night</div>
              </div>
            </div>
          </div>

          {/* Multi-Segment Proportional 0–100 Bar */}
          <div className="eff-bar-section">
            <div className="eff-bar-track" role="progressbar" aria-valuenow={report.plantEfficiencyPct} aria-valuemin={0} aria-valuemax={100}>
              {report.machines.map((mb) => {
                if (mb.contributionToPlantPct <= 0) return null;
                return (
                  <div
                    key={mb.machine.id}
                    className="eff-bar-segment"
                    style={{
                      width: `${mb.contributionToPlantPct}%`,
                      background: mb.machine.color,
                    }}
                    title={`${mb.machine.name}: ${formatNumber(mb.scheduledRecords)} records (${Math.round(mb.contributionToPlantPct)}% of full plant)`}
                  >
                    {mb.contributionToPlantPct >= 8 && (
                      <span className="eff-bar-segment-label eff-mono">
                        {mb.machine.shortName} · {Math.round(mb.contributionToPlantPct)}%
                      </span>
                    )}
                  </div>
                );
              })}

              {report.activeCeilingPct < 100 && (
                <div
                  className="eff-bar-offline-zone"
                  style={{ width: `${100 - report.activeCeilingPct}%` }}
                  title={`Offline press capacity (${100 - report.activeCeilingPct}% of full plant)`}
                >
                  {100 - report.activeCeilingPct >= 14 && (
                    <span className="eff-bar-offline-tag">
                      Offline Capacity · {100 - report.activeCeilingPct}%
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="eff-bar-ticks eff-mono">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75{report.activeCeilingPct === 75 ? ' (Active Cap)' : ''}</span>
              <span>100 ({formatNumber(report.fullPlantCapacity)} recs)</span>
            </div>

            <div className="eff-bar-legend">
              <div className="eff-legend-items">
                {report.machines.map((mb) => (
                  <span key={mb.machine.id} className="eff-legend-item">
                    <span className="eff-dot" style={{ background: mb.machine.color }} />
                    <strong style={{ color: '#e6e4dc' }}>{mb.machine.shortName}</strong>
                    <span>
                      ({Math.round(mb.weightOfPlantPct)}% weight · {formatNumber(mb.recordsPerShift)}/shift)
                    </span>
                  </span>
                ))}
              </div>
              <span style={{ color: '#7a7f8e' }}>
                2 weekday shifts/day (8am–4pm &amp; 4pm–12am)
              </span>
            </div>
          </div>

          {/* 3 Machine Status & Capacity Cards */}
          <div className="eff-machines-strip">
            {report.machines.map((mb) => {
              const isOnline = mb.machine.status === 'online';
              const isEditingCap = editingMachineId === mb.machine.id;
              return (
                <div
                  key={mb.machine.id}
                  className={`eff-machine-card${isOnline ? '' : ' offline'}`}
                >
                  <div className="eff-machine-head">
                    <div>
                      <div className="eff-machine-name">
                        <span className="eff-dot" style={{ background: mb.machine.color, width: 10, height: 10 }} />
                        {mb.machine.name}
                      </div>
                      <div className="eff-machine-sub">
                        {mb.machine.subtitle} · {Math.round(mb.weightOfPlantPct)}% of plant
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!editMode}
                      onClick={() => editMode && toggleMachineStatus(mb.machine.id)}
                      className={`eff-status-badge ${isOnline ? 'online' : 'offline'}${editMode ? ' clickable' : ''}`}
                      title={
                        editMode
                          ? `Click to mark ${mb.machine.name} ${isOnline ? 'Offline' : 'Online'}`
                          : `${mb.machine.name} is currently ${isOnline ? 'Online' : 'Offline'}`
                      }
                    >
                      <Power size={11} />
                      {isOnline ? 'Online' : 'Offline'}
                    </button>
                  </div>

                  <div className="eff-machine-nums">
                    <span>
                      <strong className="eff-mono" style={{ color: isOnline ? '#f4f2ec' : '#737888', fontSize: 15 }}>
                        {formatNumber(mb.scheduledRecords)}
                      </strong>{' '}
                      / {formatNumber(mb.machine.weeklyCapacity)} recs
                    </span>
                    <span className="eff-mono" style={{ color: isOnline ? mb.machine.color : '#737888', fontWeight: 700 }}>
                      {isOnline ? `${mb.utilizationPct}% · ${mb.coveredSlots}/10 shifts` : '0/10 · Offline'}
                    </span>
                  </div>

                  <div className="eff-mini-track">
                    <div
                      className="eff-mini-fill"
                      style={{
                        width: `${isOnline ? mb.utilizationPct : 0}%`,
                        background: mb.machine.color,
                      }}
                    />
                  </div>

                  {editMode && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }}>
                      {isEditingCap ? (
                        <div className="eff-cap-edit-row">
                          <input
                            type="number"
                            className="eff-cap-input eff-mono"
                            value={machineCapDraft}
                            onChange={(e) => setMachineCapDraft(e.target.value)}
                            min={100}
                            max={50000}
                            step={100}
                          />
                          <button
                            type="button"
                            className="eff-pill active"
                            onClick={() => saveMachineCapacity(mb.machine.id)}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="eff-pill"
                            onClick={() => setEditingMachineId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="eff-pill"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11 }}
                          onClick={() => {
                            setEditingMachineId(mb.machine.id);
                            setMachineCapDraft(String(mb.machine.weeklyCapacity));
                          }}
                        >
                          <Settings2 size={11} />
                          Target: {formatNumber(mb.machine.weeklyCapacity)}/wk ({formatNumber(mb.recordsPerShift)}/shift)
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Subbar: View Switcher, Week Note, and Edit Tools */}
        <div className="eff-subbar">
          <div className="eff-tabs">
            <button
              type="button"
              className={`eff-tab${viewTab === 'all' ? ' active' : ''}`}
              onClick={() => setViewTab('all')}
            >
              <Layers size={14} />
              Full Board
            </button>
            <button
              type="button"
              className={`eff-tab${viewTab === 'machines' ? ' active' : ''}`}
              onClick={() => setViewTab('machines')}
            >
              <Disc3 size={14} />
              3-Machine Matrix
            </button>
            <button
              type="button"
              className={`eff-tab${viewTab === 'schedule' ? ' active' : ''}`}
              onClick={() => setViewTab('schedule')}
            >
              <Users size={14} />
              Staff Schedule
            </button>
          </div>

          {/* Week Note */}
          <div className="eff-week-note-bar">
            {editMode ? (
              <input
                type="text"
                className="eff-week-note-input"
                placeholder="Add a weekly schedule note (e.g. Finebilt Side 2 steam test Wednesday AM)..."
                value={currentWeek.weekNote || ''}
                onChange={(e) =>
                  updateCurrentWeek((w) => ({ ...w, weekNote: e.target.value }))
                }
              />
            ) : currentWeek.weekNote ? (
              <div className="eff-week-note-display">
                <strong>Week Note:</strong> {currentWeek.weekNote}
              </div>
            ) : null}
          </div>

          {editMode && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="eff-btn"
                disabled={!prevWeekHasData}
                onClick={handleCopyPreviousWeek}
                title={
                  prevWeekHasData
                    ? `Copy schedule from week of ${formatWeekRange(prevWeekStart)}`
                    : 'No schedule saved for previous week yet'
                }
              >
                <Copy size={14} />
                Copy Last Week
              </button>
              <button
                type="button"
                className="eff-btn"
                onClick={() => setRosterModalOpen(true)}
              >
                <UserPlus size={14} />
                Manage Roster
              </button>
              <button
                type="button"
                className="eff-btn danger"
                disabled={currentWeek.assignments.length === 0}
                onClick={handleClearWeek}
              >
                <Trash2 size={14} />
                Clear Week
              </button>
            </div>
          )}
        </div>

        {/* Main DragDropContext wrapping Roster Dock + Machine Matrix + Shop Role Grid */}
        <DragDropContext onDragEnd={handleDragEnd}>
          {/* Sticky Draggable Staff Roster Dock (Edit Mode) */}
          {editMode && (
            <div className="eff-roster-dock">
              <div className="eff-roster-top">
                <div className="eff-roster-title">
                  <Edit3 size={14} />
                  <span>Drag Staff Into Any Shift Slot</span>
                  <span className="eff-roster-hint">
                    · Drag from here to assign, drag cards between cells to move, or click any card to fill Mon–Fri
                  </span>
                </div>
                <div className="eff-filter-pills">
                  {(['all', 'press', 'qc', 'production', 'shipping', 'operations'] as RosterFilter[]).map(
                    (role) => (
                      <button
                        key={role}
                        type="button"
                        className={`eff-pill${rosterFilter === role ? ' active' : ''}`}
                        onClick={() => setRosterFilter(role)}
                      >
                        {role === 'all' ? 'All Staff' : ROLE_LABELS[role].label}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <Droppable
                droppableId="roster-palette"
                direction="horizontal"
                isDropDisabled={true}
                renderClone={(provided, snapshot, rubric) => {
                  const person = filteredRoster[rubric.source.index];
                  if (!person) return <div ref={provided.innerRef} {...provided.draggableProps} />;
                  const hrs = report.byStaff[person.id]?.totalHours || 0;
                  return (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`eff-roster-chip${snapshot.isDragging ? ' dragging' : ''}`}
                      style={{
                        ...provided.draggableProps.style,
                        borderLeftColor: person.color,
                      }}
                    >
                      <span
                        className="eff-avatar"
                        style={{
                          background: `${person.color}22`,
                          color: person.color,
                          borderColor: `${person.color}55`,
                        }}
                      >
                        {initialsFor(person.name)}
                      </span>
                      <div className="eff-roster-chip-meta">
                        <span className="eff-roster-chip-name">{person.name}</span>
                        <span className="eff-roster-chip-role">{person.title}</span>
                      </div>
                      <span className={`eff-hours-pill eff-mono${hrs > 40 ? ' over' : ''}`}>
                        {hrs}h
                      </span>
                    </div>
                  );
                }}
              >
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="eff-roster-strip"
                  >
                    {filteredRoster.map((person, idx) => {
                      const hrs = report.byStaff[person.id]?.totalHours || 0;
                      return (
                        <Draggable
                          key={person.id}
                          draggableId={`palette:${person.id}`}
                          index={idx}
                        >
                          {(dragProvided, snapshot) => (
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                              className={`eff-roster-chip${snapshot.isDragging ? ' dragging' : ''}`}
                              style={{
                                ...dragProvided.draggableProps.style,
                                borderLeftColor: person.color,
                              }}
                            >
                              <GripVertical size={13} style={{ color: '#6b7080' }} />
                              <span
                                className="eff-avatar"
                                style={{
                                  background: `${person.color}22`,
                                  color: person.color,
                                  borderColor: `${person.color}55`,
                                }}
                              >
                                {initialsFor(person.name)}
                              </span>
                              <div className="eff-roster-chip-meta">
                                <span className="eff-roster-chip-name">{person.name}</span>
                                <span className="eff-roster-chip-role">
                                  {formatStaffRoles(person)} · {person.title}
                                </span>
                              </div>
                              <span className={`eff-hours-pill eff-mono${hrs > 40 ? ' over' : ''}`}>
                                {hrs}h
                              </span>
                            </div>
                          )}
                        </Draggable>
                      );
                    })}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          )}

          {/* ASPECT 1: Visual 3-Machine Press Matrix */}
          {(viewTab === 'all' || viewTab === 'machines') && (
            <section className="eff-section">
              <div className="eff-section-head">
                <div>
                  <div className="eff-section-title">
                    <Disc3 size={18} style={{ color: '#6EC6FF' }} />
                    3-Machine Press Matrix
                  </div>
                  <div className="eff-section-sub">
                    Press operators assigned per machine &amp; time slot — directly drives the 1–100 Efficiency Bar
                  </div>
                </div>
                <div className="eff-section-sub eff-mono">
                  {formatNumber(report.totalScheduledRecords)} / {formatNumber(report.fullPlantCapacity)} records scheduled
                </div>
              </div>

              <div className="eff-matrix-scroll">
                <table className="eff-matrix">
                  <thead>
                    <tr>
                      <th className="eff-col-label">
                        <div className="eff-day-name">Machine / Shift</div>
                        <div className="eff-day-date">Day 8a–4p · Night 4p–12a</div>
                      </th>
                      {DAYS.map((day) => {
                        const dInfo = report.byDay[day.key];
                        return (
                          <th key={day.key}>
                            <div className="eff-day-head-top">
                              <span className="eff-day-name">{day.label}</span>
                              <span className="eff-day-date eff-mono">
                                {formatShortDayDate(weekStart, day.offset)}
                              </span>
                            </div>
                            <div className="eff-day-metrics eff-mono">
                              <span>{formatNumber(dInfo.scheduledRecords)} recs</span>
                              <span style={{ color: dInfo.plantEfficiencyPct >= 60 ? '#5DCAA5' : '#9ba0ad' }}>
                                {dInfo.plantEfficiencyPct}%
                              </span>
                            </div>
                            <div className="eff-day-mini-bar">
                              <div
                                className="eff-day-mini-fill"
                                style={{ width: `${dInfo.plantEfficiencyPct}%` }}
                              />
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {report.machines.map((mb) => {
                      const isOffline = mb.machine.status !== 'online';
                      return [
                        <tr key={`${mb.machine.id}-head`} className="eff-group-row">
                          <td colSpan={6}>
                            <div className="eff-group-banner">
                              <div className="eff-group-left">
                                <span
                                  className="eff-dot"
                                  style={{ background: mb.machine.color, width: 10, height: 10 }}
                                />
                                <span>{mb.machine.name}</span>
                                <span style={{ fontWeight: 500, fontSize: 12, color: '#868b99' }}>
                                  {mb.machine.subtitle}
                                </span>
                                {isOffline && (
                                  <span className="eff-status-badge offline" style={{ padding: '2px 8px', fontSize: 10 }}>
                                    Offline — Bringing Online
                                  </span>
                                )}
                              </div>
                              <div className="eff-group-right eff-mono">
                                <span>
                                  {formatNumber(mb.recordsPerShift)} recs/shift ·{' '}
                                  {Math.round(mb.weightOfPlantPct)}% weight
                                </span>
                                <strong style={{ color: isOffline ? '#777c8c' : mb.machine.color }}>
                                  {formatNumber(mb.scheduledRecords)} / {formatNumber(mb.machine.weeklyCapacity)} ({mb.utilizationPct}%)
                                </strong>
                              </div>
                            </div>
                          </td>
                        </tr>,
                        ...SHIFTS.map((shift) => (
                          <tr key={`${mb.machine.id}-${shift.key}`}>
                            <td className="eff-shift-label-cell">
                              <div className="eff-shift-name">
                                <Clock size={12} style={{ color: mb.machine.color }} />
                                {shift.label}
                              </div>
                              <div className="eff-shift-time eff-mono">{shift.timeLabel}</div>
                            </td>
                            {DAYS.map((day) => (
                              <td key={day.key}>
                                {renderGridCell(
                                  mb.machine.id,
                                  day.key,
                                  shift.key,
                                  isOffline,
                                  mb.machine.color,
                                )}
                              </td>
                            ))}
                          </tr>
                        )),
                      ];
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* ASPECT 2: Full Staff Schedule (Shop Role Lanes + Person-by-Person Weekly View) */}
          {(viewTab === 'all' || viewTab === 'schedule') && (
            <>
              {/* Person-by-Person Weekly Schedule (Best for staff checking their shifts!) */}
              <section className="eff-section">
                <div className="eff-section-head">
                  <div>
                    <div className="eff-section-title">
                      <Users size={18} style={{ color: '#5DCAA5' }} />
                      Weekly Staff Schedule (By Person)
                    </div>
                    <div className="eff-section-sub">
                      Click any person&apos;s name to highlight all of their shifts across the board · includes press &amp; shop roles
                    </div>
                  </div>
                  <div className="eff-section-sub eff-mono">
                    {Object.keys(report.byStaff).length} staff scheduled this week
                  </div>
                </div>

                <div className="eff-matrix-scroll">
                  <table className="eff-team-table">
                    <thead>
                      <tr>
                        <th style={{ width: 210 }}>Team Member</th>
                        {DAYS.map((d) => (
                          <th key={d.key}>
                            {d.shortLabel}{' '}
                            <span style={{ fontWeight: 500, color: '#6f7482' }}>
                              {formatShortDayDate(weekStart, d.offset)}
                            </span>
                          </th>
                        ))}
                        <th style={{ width: 82, textAlign: 'right' }}>Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamScheduleRows.map((person) => {
                        const daysMap = assignmentsByStaffDay.get(person.id);
                        const summary = report.byStaff[person.id];
                        const hrs = summary?.totalHours || 0;
                        const isHi = highlightStaffId === person.id;
                        const isDim = Boolean(highlightStaffId && highlightStaffId !== person.id);
                        return (
                          <tr
                            key={person.id}
                            className={`${isHi ? 'highlighted' : ''}${isDim ? ' dimmed' : ''}`}
                          >
                            <td>
                              <div
                                className="eff-person-cell"
                                onClick={() =>
                                  setHighlightStaffId((cur) => (cur === person.id ? '' : person.id))
                                }
                              >
                                <span
                                  className="eff-avatar"
                                  style={{
                                    width: 28,
                                    height: 28,
                                    fontSize: 11,
                                    background: `${person.color}22`,
                                    color: person.color,
                                    borderColor: `${person.color}55`,
                                  }}
                                >
                                  {initialsFor(person.name)}
                                </span>
                                <div>
                                  <div className="eff-person-name">{person.name}</div>
                                  <div className="eff-person-sub">
                                    {formatStaffRoles(person)} · {person.title}
                                  </div>
                                </div>
                              </div>
                            </td>
                            {DAYS.map((d) => {
                              const list = daysMap?.[d.key] || [];
                              return (
                                <td key={d.key}>
                                  {list.length === 0 ? (
                                    <span className="eff-off-dash">—</span>
                                  ) : (
                                    <div className="eff-shift-pill-list">
                                      {list.map((asg) => {
                                        const meta = slotMeta(asg.slot, state.machines);
                                        const shiftObj = SHIFTS.find((s) => s.key === asg.shift);
                                        const cov = normalizeCoverage(asg.coverageRatio);
                                        return (
                                          <div
                                            key={asg.id}
                                            className="eff-shift-pill"
                                            style={{ borderLeftColor: meta.color }}
                                          >
                                            <div className="eff-shift-pill-top">
                                              <span style={{ color: meta.color }}>{meta.shortLabel}</span>
                                              {cov < 1 && (
                                                <span className="eff-mono" style={{ fontSize: 10, color: '#a5b4fc' }}>
                                                  {Math.round(cov * 8)}h
                                                </span>
                                              )}
                                            </div>
                                            <div className="eff-shift-pill-sub eff-mono">
                                              {shiftObj?.timeLabel}
                                              {asg.note ? ` · ${asg.note}` : ''}
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                            <td style={{ textAlign: 'right' }}>
                              <span
                                className={`eff-hours-pill eff-mono${hrs > 40 ? ' over' : ''}`}
                                style={{ fontSize: 12, padding: '4px 8px' }}
                              >
                                {hrs}h
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Non-Press Shop Floor Schedule Grid (QC, Production, Shipping, Ops) */}
              <section className="eff-section">
                <div className="eff-section-head">
                  <div>
                    <div className="eff-section-title">
                      <Layers size={18} style={{ color: '#A78BFA' }} />
                      Shop Floor &amp; Support Roles Schedule
                    </div>
                    <div className="eff-section-sub">
                      Drag or assign Quality Control, Production &amp; Prep, Shipping, and Operations shifts
                    </div>
                  </div>
                </div>

                <div className="eff-matrix-scroll">
                  <table className="eff-matrix">
                    <thead>
                      <tr>
                        <th className="eff-col-label">
                          <div className="eff-day-name">Department / Shift</div>
                          <div className="eff-day-date">Non-press shop coverage</div>
                        </th>
                        {DAYS.map((day) => (
                          <th key={day.key}>
                            <div className="eff-day-head-top">
                              <span className="eff-day-name">{day.label}</span>
                              <span className="eff-day-date eff-mono">
                                {formatShortDayDate(weekStart, day.offset)}
                              </span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ROLE_LANES.map((lane) => [
                        <tr key={`${lane.id}-head`} className="eff-group-row">
                          <td colSpan={6}>
                            <div className="eff-group-banner">
                              <div className="eff-group-left">
                                <span
                                  className="eff-dot"
                                  style={{ background: lane.color, width: 9, height: 9 }}
                                />
                                <span>{lane.name}</span>
                              </div>
                            </div>
                          </td>
                        </tr>,
                        ...SHIFTS.map((shift) => (
                          <tr key={`${lane.id}-${shift.key}`}>
                            <td className="eff-shift-label-cell">
                              <div className="eff-shift-name">
                                <Clock size={12} style={{ color: lane.color }} />
                                {shift.label}
                              </div>
                              <div className="eff-shift-time eff-mono">{shift.timeLabel}</div>
                            </td>
                            {DAYS.map((day) => (
                              <td key={day.key}>
                                {renderGridCell(lane.id, day.key, shift.key, false, lane.color)}
                              </td>
                            ))}
                          </tr>
                        )),
                      ])}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </DragDropContext>
      </div>

      {/* Quick-Assign Picker Modal (touch/click friendly) */}
      {pickerCell && (
        <div className="eff-modal-bg" onClick={() => setPickerCell(null)}>
          <div className="eff-modal" onClick={(e) => e.stopPropagation()}>
            <div className="eff-modal-head">
              <div>
                <div className="eff-modal-title">
                  Assign to {slotMeta(pickerCell.slot, state.machines).label}
                </div>
                <div style={{ fontSize: 12, color: '#8f94a3', marginTop: 2 }}>
                  {DAYS.find((d) => d.key === pickerCell.day)?.label} ·{' '}
                  {SHIFTS.find((s) => s.key === pickerCell.shift)?.label} (
                  {SHIFTS.find((s) => s.key === pickerCell.shift)?.timeLabel})
                </div>
              </div>
              <button type="button" className="eff-icon-btn" onClick={() => setPickerCell(null)}>
                <X size={16} />
              </button>
            </div>

            <div className="eff-picker-list">
              {pickerStaffOptions.map((person) => {
                const cellItems =
                  assignmentsByCell.get(
                    makeCellId(pickerCell.slot, pickerCell.day, pickerCell.shift),
                  ) || [];
                const alreadyHere = cellItems.some((a) => a.staffId === person.id);
                const hrs = report.byStaff[person.id]?.totalHours || 0;
                const sameShiftCount =
                  report.staffSlotCounts[`${person.id}:${pickerCell.day}:${pickerCell.shift}`] || 0;
                return (
                  <button
                    key={person.id}
                    type="button"
                    className="eff-picker-item"
                    style={{
                      borderLeftColor: person.color,
                      opacity: alreadyHere ? 0.45 : 1,
                    }}
                    disabled={alreadyHere}
                    onClick={() => {
                      assignStaffToCell(
                        person.id,
                        pickerCell.slot,
                        pickerCell.day,
                        pickerCell.shift,
                      );
                      setPickerCell(null);
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <span
                        className="eff-avatar"
                        style={{
                          width: 26,
                          height: 26,
                          fontSize: 10,
                          background: `${person.color}22`,
                          color: person.color,
                          borderColor: `${person.color}55`,
                        }}
                      >
                        {initialsFor(person.name)}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{person.name}</div>
                        <div style={{ fontSize: 11, color: '#8f94a3' }}>
                          {formatStaffRoles(person)} · {person.title}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {sameShiftCount > 0 && !alreadyHere && (
                        <span className="eff-multi-badge">On another slot</span>
                      )}
                      {alreadyHere ? (
                        <span style={{ fontSize: 11, color: '#5DCAA5', fontWeight: 700 }}>Assigned</span>
                      ) : (
                        <span className="eff-hours-pill eff-mono">{hrs}h</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Edit Assignment Modal (Coverage Hours, Note, Fill Mon–Fri, Remove) */}
      {editingAssignment && editMode && (
        <div className="eff-modal-bg" onClick={() => setEditingAssignmentId(null)}>
          <div className="eff-modal" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const person = staffMap.get(editingAssignment.staffId);
              const meta = slotMeta(editingAssignment.slot, state.machines);
              const cov = normalizeCoverage(editingAssignment.coverageRatio);
              return (
                <>
                  <div className="eff-modal-head">
                    <div>
                      <div className="eff-modal-title">{person?.name || editingAssignment.staffId}</div>
                      <div style={{ fontSize: 12, color: '#8f94a3', marginTop: 2 }}>
                        {meta.label} · {DAYS.find((d) => d.key === editingAssignment.day)?.label} ·{' '}
                        {SHIFTS.find((s) => s.key === editingAssignment.shift)?.label}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="eff-icon-btn"
                      onClick={() => setEditingAssignmentId(null)}
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="eff-form-row">
                    <label className="eff-form-label">Shift Length / Coverage</label>
                    <div className="eff-cov-grid">
                      {[
                        { ratio: 1, label: 'Full 8h' },
                        { ratio: 0.75, label: '6h' },
                        { ratio: 0.625, label: '5h' },
                        { ratio: 0.5, label: '4h' },
                        { ratio: 0.375, label: '3h' },
                        { ratio: 0.25, label: '2h' },
                        { ratio: 0.125, label: '1h Relief' },
                      ].map((opt) => (
                        <button
                          key={opt.ratio}
                          type="button"
                          className={`eff-cov-btn${cov === opt.ratio ? ' active' : ''}`}
                          onClick={() =>
                            patchAssignment(editingAssignment.id, { coverageRatio: opt.ratio })
                          }
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="eff-form-row">
                    <label className="eff-form-label">Shift Note (optional)</label>
                    <input
                      type="text"
                      className="eff-input"
                      placeholder="e.g. Lead, Training, 10am start..."
                      value={editingAssignment.note || ''}
                      onChange={(e) =>
                        patchAssignment(editingAssignment.id, { note: e.target.value })
                      }
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginTop: 18,
                    }}
                  >
                    <button
                      type="button"
                      className="eff-btn primary"
                      onClick={() => fillMonFriForAssignment(editingAssignment.id)}
                    >
                      <Copy size={14} />
                      Fill Mon–Fri (Same Slot)
                    </button>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="eff-btn danger"
                        onClick={() => removeAssignment(editingAssignment.id)}
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                      <button
                        type="button"
                        className="eff-btn"
                        onClick={() => setEditingAssignmentId(null)}
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Manage Roster Modal */}
      {rosterModalOpen && editMode && (
        <div className="eff-modal-bg" onClick={() => setRosterModalOpen(false)}>
          <div className="eff-modal" onClick={(e) => e.stopPropagation()}>
            <div className="eff-modal-head">
              <div className="eff-modal-title">Manage Staff Roster</div>
              <button
                type="button"
                className="eff-icon-btn"
                onClick={() => setRosterModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="eff-form-row">
              <label className="eff-form-label">Add New Team Member</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
                <input
                  type="text"
                  className="eff-input"
                  placeholder="Full name"
                  value={newPersonName}
                  onChange={(e) => setNewPersonName(e.target.value)}
                />
                <input
                  type="text"
                  className="eff-input"
                  placeholder="Title (e.g. Press Operator)"
                  value={newPersonTitle}
                  onChange={(e) => setNewPersonTitle(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <select
                  className="eff-select"
                  value={newPersonRole}
                  onChange={(e) => setNewPersonRole(e.target.value as StaffRole)}
                >
                  {(['press', 'qc', 'production', 'shipping', 'operations'] as StaffRole[]).map((r) => (
                    <option key={r} value={r}>
                      {ROLE_LABELS[r].label}
                    </option>
                  ))}
                </select>
                <div className="eff-color-swatches">
                  {STAFF_PALETTE.slice(0, 8).map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`eff-swatch${newPersonColor === c ? ' active' : ''}`}
                      style={{ background: c }}
                      onClick={() => setNewPersonColor(c)}
                      aria-label={`Select color ${c}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="eff-btn primary"
                  disabled={!newPersonName.trim()}
                  onClick={handleAddPerson}
                >
                  <Plus size={14} />
                  Add
                </button>
              </div>
            </div>

            <div className="eff-roster-manage-list">
              {state.staff.map((person) => (
                <div
                  key={person.id}
                  className={`eff-roster-manage-row${person.active ? '' : ' inactive'}`}
                  style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                      <span
                        className="eff-avatar"
                        style={{
                          background: `${person.color}22`,
                          color: person.color,
                          borderColor: `${person.color}55`,
                        }}
                      >
                        {initialsFor(person.name)}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {person.name}
                        </div>
                        <div style={{ fontSize: 11, color: '#8f94a3' }}>
                          {formatStaffRoles(person)} · {person.title}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <select
                        className="eff-select"
                        style={{ padding: '4px 7px', fontSize: 11 }}
                        value={person.role}
                        onChange={(e) => updateStaffRole(person.id, e.target.value as StaffRole)}
                        title="Primary role"
                      >
                        {(['press', 'qc', 'production', 'shipping', 'operations'] as StaffRole[]).map(
                          (r) => (
                            <option key={r} value={r}>
                              Primary: {ROLE_LABELS[r].label}
                            </option>
                          ),
                        )}
                      </select>
                      <button
                        type="button"
                        className="eff-pill"
                        onClick={() => toggleStaffActive(person.id)}
                      >
                        {person.active ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 5, paddingLeft: 29 }}>
                    <span style={{ fontSize: 10, color: '#707585', marginRight: 2 }}>Also trained for:</span>
                    {(['press', 'qc', 'production', 'shipping', 'operations'] as StaffRole[])
                      .filter((r) => r !== person.role)
                      .map((r) => {
                        const has = staffHasRole(person, r);
                        return (
                          <button
                            key={r}
                            type="button"
                            className={`eff-pill${has ? ' active' : ''}`}
                            style={{ fontSize: 10, padding: '2px 7px' }}
                            onClick={() => toggleStaffExtraRole(person.id, r)}
                          >
                            {has ? '✓ ' : '+ '}
                            {ROLE_LABELS[r].label}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
