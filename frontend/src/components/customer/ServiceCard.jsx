// components/customer/ServiceCard.jsx – one service on the home page (click = start a booking)
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon, { serviceIcon } from "../common/Icon";
import Photo from "./Photo";
import { SERVICE_PHOTOS } from "../../utils/constants";

export default function ServiceCard({ service }) {
  const navigate = useNavigate();
  const [hasPhoto, setHasPhoto] = useState(false);
  const icon = serviceIcon(service.name);

  return (
    <button className="svc rv" onClick={() => navigate(`/book?service=${encodeURIComponent(service.name)}`)}>
      <div className={`art ${hasPhoto ? "has" : ""}`} data-ph="svc">
        <Photo src={SERVICE_PHOTOS[icon]} onState={setHasPhoto} />
        <Icon name={icon} />
      </div>
      <div className="txt">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <small><span>About {service.duration || "—"}</span><span>Book now →</span></small>
      </div>
    </button>
  );
}
