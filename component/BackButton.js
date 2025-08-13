import { CircleArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

function BackButton() {
  return (
    <div>
      <div>
        <Link href="/">
          <CircleArrowLeft className="" />
        </Link>
      </div>
    </div>
  );
}

export default BackButton;
