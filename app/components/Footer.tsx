export default function Footer() {
  return (
    <footer className="bg-bg2 border-t border-line py-10">
      <div className="container-app text-center">
        <p className="text-text font-semibold text-sm tracking-tight-apple mb-1">
          NWA Coding Lab
        </p>
        <p className="text-muted text-xs">
          &copy; {new Date().getFullYear()} Next World Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
