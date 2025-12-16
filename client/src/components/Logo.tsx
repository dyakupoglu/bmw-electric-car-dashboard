import React from "react";
import Image from "next/image";
import logo from "@/public/images/logos/Logo_BMW_GROUP.svg";

const Logo = () => {
  return (
    <Image
      src={logo}
      alt={"BMW Group Logo"}
      sizes="100vw"
      style={{
        width: "auto",
        height: "38px",
      }}
      priority
    />
  );
};

export default Logo;
