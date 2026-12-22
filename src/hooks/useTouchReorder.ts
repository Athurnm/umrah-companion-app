import { useCallback, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';

interface DragState {
  id: string;
  startY: number;
  currentY: number;
  overId: string | null;
}

interface ItemRect {
  id: string;
  top: number;
  bottom: number;
  midY: number;
}

export function stepMoveId(
  visibleIds: string[],
  id: string,
  direction: -1 | 1,
  onReorder: (sourceId: string, targetId: string) => void
): void {
  const index = visibleIds.indexOf(id);
  if (index === -1) return;
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= visibleIds.length) return;
  onReorder(id, visibleIds[targetIndex]);
}

export function useTouchReorder(onReorder: (sourceId: string, targetId: string) => void) {
  const containerRef = useRef<HTMLElement | null>(null);
  const rectsRef = useRef<ItemRect[]>([]);
  const pointerIdRef = useRef<number | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const dragStateRef = useRef<DragState | null>(null);

  const updateDragState = useCallback((next: DragState | null) => {
    dragStateRef.current = next;
    setDragState(next);
  }, []);

  const getHandleProps = useCallback(
    (id: string) => ({
      style: {
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none'
      } as CSSProperties,
      onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture may not be supported on older browsers
        }
        pointerIdRef.current = e.pointerId;

        const container = containerRef.current;
        if (container) {
          const nodes = container.querySelectorAll<HTMLElement>('[data-reorder-item-id]');
          rectsRef.current = Array.from(nodes).map((node) => {
            const rect = node.getBoundingClientRect();
            return {
              id: node.dataset.reorderItemId || '',
              top: rect.top,
              bottom: rect.bottom,
              midY: rect.top + rect.height / 2
            };
          });
        } else {
          rectsRef.current = [];
        }

        updateDragState({
          id,
          startY: e.clientY,
          currentY: e.clientY,
          overId: id
        });
      },
      onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
        const cur = dragStateRef.current;
        if (!cur || cur.id !== id || pointerIdRef.current !== e.pointerId) return;
        e.preventDefault();

        const rects = rectsRef.current;
        let nextOverId = cur.id;
        if (rects.length > 0) {
          for (const rect of rects) {
            if (!rect.id) continue;
            if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
              nextOverId = rect.id;
              break;
            }
          }
          if (nextOverId === cur.id) {
            // Check above first or below last
            const first = rects[0];
            const last = rects[rects.length - 1];
            if (e.clientY < first.midY && first.id) {
              nextOverId = first.id;
            } else if (e.clientY > last.midY && last.id) {
              nextOverId = last.id;
            }
          }
        }

        updateDragState({
          ...cur,
          currentY: e.clientY,
          overId: nextOverId
        });
      },
      onPointerUp: (e: ReactPointerEvent<HTMLElement>) => {
        const cur = dragStateRef.current;
        if (!cur || cur.id !== id || pointerIdRef.current !== e.pointerId) return;
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
        pointerIdRef.current = null;
        rectsRef.current = [];
        const overId = cur.overId;
        updateDragState(null);
        if (overId && overId !== cur.id) {
          onReorder(cur.id, overId);
        }
      },
      onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => {
        if (pointerIdRef.current !== e.pointerId) return;
        pointerIdRef.current = null;
        rectsRef.current = [];
        updateDragState(null);
      }
    }),
    [onReorder, updateDragState]
  );

  const getItemProps = useCallback(
    (id: string) => {
      const isDragging = dragState?.id === id;
      const isDropTarget = dragState !== null && dragState.id !== id && dragState.overId === id;
      const deltaY = isDragging && dragState ? dragState.currentY - dragState.startY : 0;

      const style: CSSProperties = isDragging
        ? {
            transform: `translateY(${deltaY}px)`,
            zIndex: 30,
            position: 'relative',
            boxShadow: 'var(--elevation-level-3)'
          }
        : isDropTarget
          ? {
              outline: '2px dashed var(--color-primary)',
              outlineOffset: '2px'
            }
          : {};

      return {
        'data-reorder-item-id': id,
        className: isDragging ? 'reorder-dragging' : undefined,
        style
      };
    },
    [dragState]
  );

  return {
    containerRef,
    isDragging: dragState !== null,
    draggingId: dragState?.id ?? null,
    getHandleProps,
    getItemProps
  };
}
