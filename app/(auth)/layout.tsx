import "./style.css";
import type { PropsWithChildren } from "react";

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="h-full flex items-center justify-center auth-bg-light dark:auth-bg-dark">
      {children}
    </div>
  );
};

export default AuthLayout;
