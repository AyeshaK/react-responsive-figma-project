import "./Topics.css";
import { elementTopicFrequencies } from "../../assets";

const Topics = () => {
  return (
    <section id="topics" className="black">
      <div className="wrapper">
        <h2>What will you learn?</h2>
        <div className="content-container">
          <ul className="topics-list">
            <li>What are frequencies</li>
            <li>Using DAW</li>
            <li>Vocals Processing</li>
            <li>Mixing</li>
            <li>Mixing Console</li>
            <li>Mastering</li>
          </ul>
          <div className="topic-image">
            <img
              src={elementTopicFrequencies}
              className="element-topic-img"
            ></img>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topics;
