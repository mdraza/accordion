import Accordion from "./components/Accordion";

const accordionData = [
  {
    id: "item-1",
    title: "Accordion Item 1",
    content: "This is the content for item 1.",
  },
  {
    id: "item-2",
    title: "Accordion Item 2",
    content: "This is the content for item 2.",
  },
  {
    id: "item-3",
    title: "Accordion Item 3",
    content: "This is the content for item 3.",
  },
  {
    id: "item-4",
    title: "Accordion Item 4",
    content: "This is the content for item 4.",
  },
  {
    id: "item-5",
    title: "Accordion Item 5",
    content: "This is the content for item 5.",
  },
];

const App = () => {
  return (
    <div>
      <Accordion data={accordionData} />
    </div>
  );
};

export default App;
