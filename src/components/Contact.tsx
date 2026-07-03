import { useState } from "react";

const Contact = () => {
  // Controlled state para los campos que estaban sin onChange (radio/checkbox controlados)
  const [selectedRadio, setSelectedRadio] = useState("option1");
  const [checkDefault, setCheckDefault] = useState(false);
  const [checkChecked, setCheckChecked] = useState(true);
  const [switchDefault, setSwitchDefault] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(true);

  return (
    <>
      <div className="container">
        <form onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>Formulario de Contacto</legend>
            <div className="row">
              <label htmlFor="staticEmail" className="col-sm-2 col-form-label">Email</label>
              <div className="col-sm-10">
                <input type="text" readOnly className="form-control-plaintext" id="staticEmail" value="email@example.com" onChange={() => {}} />
              </div>
            </div>
            <div>
              <label htmlFor="exampleInputEmail1" className="form-label mt-4">Email address</label>
              <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email" />
              <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
            </div>
            <div>
              <label htmlFor="exampleInputPassword1" className="form-label mt-4">Password</label>
              <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Password" />
            </div>
            <div>
              <label htmlFor="exampleSelect1" className="form-label mt-4">Example select</label>
              <select className="form-select" id="exampleSelect1">
                {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="exampleDisabledSelect1" className="form-label mt-4">Example disabled select</label>
              <select className="form-select" id="exampleDisabledSelect1" disabled>
                {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="exampleSelect2" className="form-label mt-4">Example multiple select</label>
              <select multiple className="form-select" id="exampleSelect2">
                {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="exampleTextarea" className="form-label mt-4">Example textarea</label>
              <textarea className="form-control" id="exampleTextarea" />
            </div>
            <div>
              <label htmlFor="formFile" className="form-label mt-4">Default file input example</label>
              <input className="form-control" type="file" id="formFile" />
            </div>

            {/* Radio buttons — controlados con onChange */}
            <fieldset>
              <legend className="mt-4">Radio buttons</legend>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="optionsRadios" id="optionsRadios1"
                  value="option1" checked={selectedRadio === "option1"} onChange={() => setSelectedRadio("option1")} />
                <label className="form-check-label" htmlFor="optionsRadios1">
                  Option one is this and that—be sure to include why it's great
                </label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="optionsRadios" id="optionsRadios2"
                  value="option2" checked={selectedRadio === "option2"} onChange={() => setSelectedRadio("option2")} />
                <label className="form-check-label" htmlFor="optionsRadios2">
                  Option two can be something else and selecting it will deselect option one
                </label>
              </div>
              <div className="form-check disabled">
                <input className="form-check-input" type="radio" name="optionsRadios" id="optionsRadios3"
                  value="option3" disabled />
                <label className="form-check-label" htmlFor="optionsRadios3">Option three is disabled</label>
              </div>
            </fieldset>

            {/* Checkboxes — controlados con onChange */}
            <fieldset>
              <legend className="mt-4">Checkboxes</legend>
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="flexCheckDefault"
                  checked={checkDefault} onChange={() => setCheckDefault(!checkDefault)} />
                <label className="form-check-label" htmlFor="flexCheckDefault">Default checkbox</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="flexCheckChecked"
                  checked={checkChecked} onChange={() => setCheckChecked(!checkChecked)} />
                <label className="form-check-label" htmlFor="flexCheckChecked">Checked checkbox</label>
              </div>
            </fieldset>

            {/* Switches — controlados con onChange */}
            <fieldset>
              <legend className="mt-4">Switches</legend>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault"
                  checked={switchDefault} onChange={() => setSwitchDefault(!switchDefault)} />
                <label className="form-check-label" htmlFor="flexSwitchCheckDefault">Default switch checkbox input</label>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="flexSwitchCheckChecked"
                  checked={switchChecked} onChange={() => setSwitchChecked(!switchChecked)} />
                <label className="form-check-label" htmlFor="flexSwitchCheckChecked">Checked switch checkbox input</label>
              </div>
            </fieldset>

            <fieldset>
              <legend className="mt-4">Ranges</legend>
              <label htmlFor="customRange1" className="form-label">Example range</label>
              <input type="range" className="form-range" id="customRange1" />
              <label htmlFor="disabledRange" className="form-label">Disabled range</label>
              <input type="range" className="form-range" id="disabledRange" disabled />
              <label htmlFor="customRange3" className="form-label">Example range</label>
              <input type="range" className="form-range" min="0" max="5" step="0.5" id="customRange3" />
            </fieldset>

            <button type="submit" className="btn btn-primary mt-4">Submit</button>
          </fieldset>
        </form>
      </div>
    </>
  );
};

export default Contact;
