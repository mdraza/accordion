import { useState } from "react";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";

const Accordion = ({ data }) => {
  const [isOpen, setIsOpen] = useState(0);

  const handleAccordion = (index) => {
    setIsOpen(isOpen === index ? null : index);
  };

  return (
    <div className="accordion">
      <h2>Accordion</h2>
      {data.map((acc, index) => (
        <div className="accordion-item" key={acc.id}>
          <div
            className="accordion-title"
            onClick={() => handleAccordion(index)}
          >
            {acc.title}
            <span>
              {isOpen === index ? <IoIosArrowDown /> : <IoIosArrowForward />}
            </span>
          </div>
          {isOpen === index && (
            <div className="accordion-content">{acc.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
