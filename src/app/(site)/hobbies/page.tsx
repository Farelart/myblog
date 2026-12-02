import type { Metadata } from "next";
import { GiPianoKeys } from "react-icons/gi";
import { HiOutlineBookOpen } from "react-icons/hi2";

export const metadata: Metadata = { title: "Hobbies · Farel Ganlaky" };

const hobbies = [
  {
    name: "Reading papers",
    Icon: HiOutlineBookOpen,
    text: "Mostly on agentic retrieval, memory and continual learning.",
  },
  {
    name: "Piano",
    Icon: GiPianoKeys,
    text: "Playing whenever I'm not building.",
  },
];

export default function Hobbies() {
  return (
    <ul className="-mt-4">
      {hobbies.map(({ name, Icon, text }) => (
        <li
          key={name}
          className="flex items-start gap-4 border-b border-(--border) py-5 last:border-b-0"
        >
          <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-(--muted)" />
          <div>
            <h2 className="text-[17px] font-normal leading-snug text-foreground">{name}</h2>
            <p className="mt-1 text-[15px] leading-[1.65] text-(--muted)">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
