type LoaderProps = {
  fullPage?: boolean;
};

export default function Loader({ fullPage = false }: LoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-6 bg-[#FDE8E9] dark:bg-[#241616] ${
        fullPage ? "fixed inset-0 z-[400]" : "flex-1 min-h-[50vh]"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-2 border-[#e8c0c8] border-t-[#8b7355] animate-spin" />
      </div>
      <p className="font-semibold text-lg text-[#2d2a26] dark:text-[#FFE5D9] tracking-tight">Loading</p>
    </div>
  );
}
