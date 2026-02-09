import "./BoxModel.css";

const BoxModel = () => {
  return (
    <div className="margin">
      <span className="label margin-label">Margin</span>

      <div className="border">
        <span className="label border-label">Border</span>

        <div className="padding">
          <span className="label padding-label">Padding</span>

          <div className="content">
            Content
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoxModel;
