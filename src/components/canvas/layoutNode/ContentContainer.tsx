import {
  Fragment,
  type ComponentProps,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type RefCallback,
  type SyntheticEvent,
} from "react";
import DivBox from "../DivBox";
import CanvasDropZone, { type CanvasDropTarget } from "../CanvasDropZone";
import type {
  ComponentLayout,
  ContainerDirection,
  LayoutComponent,
} from "../../../types/types";
import { useRuntimeSelection } from "./useRuntimeSelection";
import { resolveSize } from "../../editor/utils/layoutSize";

type RuntimeContainerComponent = Extract<
  LayoutComponent,
  {
    type: "container" | "flex" | "form";
  }
>;

type Props = {
  previewMode: boolean;
  canvasWidth: number;
  isMobile: boolean;
  component: RuntimeContainerComponent;
  children: LayoutComponent[];
  draggingIds: string[];
  activeDropTarget: CanvasDropTarget | null;
  runtimeCommandMode: string | null;
  setRuntimeCommandMode: (value: string | null) => void;
  setActiveDropTarget: (target: CanvasDropTarget | null) => void;
  onLayoutChange: (
    id: string,
    layout: Partial<ComponentLayout>,
    recordHistory?: boolean,
  ) => void;
  onSelect: (
    id: string,
    openEditPanel?: boolean,
    multiSelect?: boolean,
  ) => void;
  onEdit: (id: string) => void;
  onCopy: (id: string) => void;
  onDelete: (id: string) => void;
  onCreate: (parentId: string | null, index: number) => void;
  onDrop: ComponentProps<typeof CanvasDropZone>["onDrop"];
  snapLayout: (layout: Partial<ComponentLayout>) => Partial<ComponentLayout>;
  nodeStyle: CSSProperties;
  jsEventProps: HTMLAttributes<HTMLDivElement>;
  executeJsActions: (
    eventName: string,
    event: SyntheticEvent<HTMLElement>,
  ) => void;
  handleComponentRef: RefCallback<HTMLDivElement>;
  renderWithPositionParent: (node: ReactNode) => ReactNode;
  dragHandleView: ReactNode;
  isPrimarySelected: boolean;
  isSelected: boolean;
  presentationEditStyle: CSSProperties;
  setEditToolbarVisible: (visible: boolean) => void;
  renderChildNode: (child: LayoutComponent) => ReactNode;
};

export default function ContentContainer({
  previewMode,
  canvasWidth,
  isMobile,
  component,
  children,
  draggingIds,
  activeDropTarget,
  runtimeCommandMode,
  setRuntimeCommandMode,
  setActiveDropTarget,
  onLayoutChange,
  onSelect,
  onEdit,
  onCopy,
  onDelete,
  onCreate,
  onDrop,
  snapLayout,
  nodeStyle,
  jsEventProps,
  executeJsActions,
  handleComponentRef,
  renderWithPositionParent,
  dragHandleView,
  isPrimarySelected,
  isSelected,
  presentationEditStyle,
  setEditToolbarVisible,
  renderChildNode,
}: Props) {
  const originalDirection: ContainerDirection =
    component.props.direction ??
    (component.type === "container" || component.type === "flex"
      ? "row"
      : "column");

  const direction: ContainerDirection =
    (isMobile || canvasWidth <= 420) && originalDirection === "row"
      ? "column"
      : originalDirection;

  const isRow = direction === "row";
  const justifyContent =
    component.props.justifyContent ??
    (component.type === "container" ? "space-between" : "flex-start");
  const alignItems = component.props.alignItems ?? "stretch";

  const {
    runtimeSelectionVisible,
    runtimeSelectionRect,
    onContextMenu,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
  } = useRuntimeSelection({
    previewMode,
    runtimeCommandMode,
    setRuntimeCommandMode,
  });

  const containerContent = (
    <>
      <div
        style={{
          position: "relative",
          alignSelf: "stretch",
          flex: "0 0 auto",
          width: isRow ? 0 : "100%",
          height: isRow ? "auto" : 0,
          minWidth: 0,
          minHeight: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "visible",
        }}
      >
        <CanvasDropZone
          previewMode={previewMode}
          parentId={component.id}
          index={0}
          direction={direction}
          draggingIds={draggingIds}
          activeDropTarget={activeDropTarget}
          setActiveDropTarget={setActiveDropTarget}
          onDrop={onDrop}
          onCreate={onCreate}
        />
      </div>

      {children.map((child, index) => {
        const childIsAbsolute = child.layout?.position === "absolute";
        const widthMode =
          child.layout?.widthMode ??
          (child.type === "image" ||
          child.type === "imageSlider" ||
          child.type === "imageSwiperSlider"
            ? "fill"
            : undefined);
        const heightMode =
          child.layout?.heightMode ??
          (child.type === "image" ||
          child.type === "imageSlider" ||
          child.type === "imageSwiperSlider"
            ? "fill"
            : undefined);

        const childWidth = resolveSize(
          widthMode,
          child.layout?.width,
          child.layout?.widthUnit ?? "px",
        );

        const childHeight = resolveSize(
          heightMode,
          child.layout?.height,
          child.layout?.heightUnit ?? "px",
        );

        const childWrapperStyle: CSSProperties = childIsAbsolute
          ? {
              display: "contents",
            }
          : isMobile
            ? {
                width: "100%",
                minWidth: 0,
                maxWidth: "100%",
                flex: "0 0 auto",
              }
            : isRow
              ? {
                  width: widthMode === "fill" ? 0 : childWidth,

                  height:
                    heightMode === "fixed" || heightMode === "fill"
                      ? childHeight
                      : "auto",

                  alignSelf: "auto",

                  flex:
                    widthMode === "fixed"
                      ? "0 0 auto"
                      : widthMode === "fill"
                        ? "1 1 0"
                        : "0 1 auto",

                  minWidth: 0,
                  minHeight: 0,
                  maxWidth: widthMode === "fixed" ? "none" : "100%",
                }
              : {
                  width: childWidth,
                  height: childHeight,
                  minWidth: 0,
                  maxWidth: widthMode === "fixed" ? "none" : "100%",
                };

        return (
          <Fragment key={child.id}>
            <div style={childWrapperStyle}>{renderChildNode(child)}</div>

            {!childIsAbsolute && child.type !== "scrollToTopButton" && (
              <div
                style={{
                  position: "relative",
                  alignSelf: "stretch",
                  flex: "0 0 auto",
                  width: isRow ? 0 : "100%",
                  height: isRow ? "auto" : 0,
                  minWidth: 0,
                  minHeight: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "visible",
                }}
              >
                <CanvasDropZone
                  previewMode={previewMode}
                  parentId={component.id}
                  index={index + 1}
                  direction={direction}
                  draggingIds={draggingIds}
                  activeDropTarget={activeDropTarget}
                  setActiveDropTarget={setActiveDropTarget}
                  onDrop={onDrop}
                  onCreate={onCreate}
                />
              </div>
            )}
          </Fragment>
        );
      })}

      {isRow && children.length === 0 && (
        <div
          style={{
            position: "relative",
            alignSelf: "stretch",
            flex: "0 0 auto",
            width: isRow ? 0 : "100%",
            height: isRow ? "auto" : 0,
            minWidth: 0,
            minHeight: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "visible",
          }}
        >
          <CanvasDropZone
            previewMode={previewMode}
            parentId={component.id}
            index={children.length}
            direction={direction}
            draggingIds={draggingIds}
            activeDropTarget={activeDropTarget}
            setActiveDropTarget={setActiveDropTarget}
            onDrop={onDrop}
            onCreate={onCreate}
          />
        </div>
      )}
    </>
  );

  return renderWithPositionParent(
    <div
      ref={handleComponentRef}
      data-component-id={component.id}
      style={nodeStyle}
      {...jsEventProps}
      onClick={(event) => executeJsActions("click", event)}
      onContextMenu={onContextMenu}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <DivBox
        previewMode={previewMode}
        isSelected={isPrimarySelected}
        positionContextId={component.id}
        layout={component.layout}
        onLayoutChange={(layout, recordHistory) =>
          onLayoutChange(component.id, layout, recordHistory)
        }
        onComponentSelect={(multiSelect) =>
          onSelect(component.id, false, multiSelect)
        }
        onEdit={() => onEdit(component.id)}
        onCopy={() => onCopy(component.id)}
        onDelete={() => onDelete(component.id)}
        onToolbarVisibleChange={setEditToolbarVisible}
        snapLayout={snapLayout}
        style={{
          ...component.contentStyle,
          ...component.style,
          transition: "opacity 120ms ease",
          outline:
            !previewMode && isSelected
              ? "2px solid #0d6efd"
              : !previewMode
                ? "1px dashed #adb5bd"
                : component.style?.outline,
          outlineOffset: !previewMode && isSelected ? "2px" : "-1px",

          ...presentationEditStyle,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            minHeight: 0,
          }}
        >
          {dragHandleView}

          {previewMode && runtimeSelectionVisible && runtimeSelectionRect && (
            <div
              style={{
                position: "absolute",
                left: runtimeSelectionRect.left,
                top: runtimeSelectionRect.top,
                width: runtimeSelectionRect.width,
                height: runtimeSelectionRect.height,
                border: "1px solid #38bdf8",
                background: "rgba(56, 189, 248, 0.15)",
                pointerEvents: "none",
                zIndex: 9999,
              }}
            />
          )}

          {component.type === "form" ? (
            <form
              action={component.props.action || undefined}
              method={component.props.method ?? "post"}
              onSubmit={(event) => {
                event.preventDefault();
              }}
              style={{
                display: "flex",
                flexDirection: direction,
                gap: component.props.gap ?? 8,
                width: "100%",
                minWidth: 0,
                height: "100%",
                minHeight: 0,
                justifyContent,
                alignItems,
              }}
            >
              {containerContent}
            </form>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: direction,
                gap: component.props.gap ?? 8,
                width: "100%",
                minWidth: 0,
                height: "100%",
                minHeight: 0,
                justifyContent,
                alignItems,
              }}
            >
              {containerContent}
            </div>
          )}
        </div>
      </DivBox>
    </div>,
  );
}
