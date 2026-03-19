import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./quote.css"

import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
export default function Quote() {
  return (
    <div className="quote container">
      <p className="text">
        <FontAwesomeIcon icon={faQuoteLeft}></FontAwesomeIcon>
        Food is the fuel for our bodies and the spark for our souls. It's a
        universal language that connects us all. From spicy curries to
        comforting desserts, food evokes emotions and creates memories. Sharing
        a meal with loved ones is one of life's greatest joys. Food is not
        just sustenance, it's a celebration of culture and community.
      </p>
      <p className="author">
        ~ Krushna Deshmukh
      </p>
    </div>
  );
}
