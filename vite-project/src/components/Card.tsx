import { CardHeader } from "./CardHeader";
import { CardBody } from "./CardBody";
import { CardFooter } from "./CardFooter";


interface CardData {title: string; textContent: string; footerContent: string;}

export function Card({ data }: { data: CardData }) {
  return (
    <div className="card">
      <CardHeader text={data.title} />
      <CardBody content={data.textContent} />
      <CardFooter content={data.footerContent} />
    </div>

  );
}
