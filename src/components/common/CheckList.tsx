import { CheckIcon } from "./Icons";

type Props = {
  items: string[];
  columns?: boolean;
  light?: boolean;
};

export default function CheckList({ items, columns = false, light = false }: Props) {
  return (
    <ul className={`space-y-3 ${columns ? "sm:grid sm:grid-cols-2 sm:gap-x-10 sm:space-y-0 sm:gap-y-3" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-teal-600" />
          <span className={light ? "text-white/90" : ""}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
