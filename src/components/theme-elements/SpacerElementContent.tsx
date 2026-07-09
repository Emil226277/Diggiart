export function SpacerElementContent({ editable }: { editable: boolean }) {
  if (!editable) return null;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        border: "1px dashed rgba(43,35,32,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        color: "rgba(43,35,32,0.4)",
      }}
    >
      Boşluq
    </div>
  );
}
