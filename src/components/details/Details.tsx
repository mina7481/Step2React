import type { User } from "../dashboard/type";
import "./Details.css";
function Details({ data }: { data: User | null }) {
  const text: string = "no Adress";
  if (!data) {
    return;
  }
  return (
    <>
      <div className="details_item">
        <div>name:</div> {data.name}</div>
      <div className="details_item">
        <div>age:</div> {data.age}</div>
      <div className="details_item">
        <div>
            address:
        </div>
      {data.address ? data.address : text}
      </div>
    </>
  );
}

export default Details;
