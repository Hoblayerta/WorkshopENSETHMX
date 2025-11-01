// components/EnsProfile.tsx
'use client';
import React from "react";
import { useAccount, useEnsName, useEnsAvatar } from "wagmi";

export const EnsProfile: React.FC = () => {
  const { address } = useAccount();
  const { data: name } = useEnsName({ address, chainId: 1 });
  const { data: avatar } = useEnsAvatar({ name, chainId: 1 });

  return (
    <div className="flex items-center gap-2">
      {avatar && <img src={avatar} className="h-8 w-8 rounded-full" alt="ENS Avatar" />}
      <div className="flex flex-col leading-none">
        <span className="font-semibold">{name ?? address}</span>
        <span className="text-grey text-sm">{address}</span>
      </div>
    </div>
  );
};
