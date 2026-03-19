export function AnimatedOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <div className="bg-orb bg-orb-1 top-[-200px] left-[-100px] animate-float" />
      <div className="bg-orb bg-orb-2 bottom-[-150px] right-[-100px] animate-float" style={{animationDelay: "-3s"}} />
      <div className="bg-orb bg-orb-3 top-[40%] left-[60%] animate-float" style={{animationDelay: "-5s"}} />
    </div>
  );
}
