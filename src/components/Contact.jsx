import { useRef, useState } from "react";

import { gameProgressPrefill } from "../game-progress";
import Button from "./Button";
import { framedChipClasses } from "./chip-classes";

import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";
import resume from "../assets/resume.png";

const Contact = () => {
  // Netlify drops any field that is not in the form it found in the deployed HTML.
  const form = useRef();

  const [status, setStatus] = useState(null);
  const [gameProgress] = useState(gameProgressPrefill);

  const sendEmail = (e) => {
    e.preventDefault();

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form.current)).toString(),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Netlify refused the form with ${response.status}`);
        }
        setStatus("success");
        form.current.reset();
      })
      .catch(() => {
        setStatus("error");
      });
  };

  return (
    <div
      id='contact'
      className="bg-white p-8 rounded-lg shadow-lg"
    >
      <div
        id="contact-header"
        className="flex flex-col items-center justify-center"
      >
        <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
        <h3 className="text-gray-600 mb-8">(duncanwoodpro@gmail.com)</h3>
        <div className={`${framedChipClasses} p-2 flex flex-row mb-10`}>
          <a
            href="https://www.linkedin.com/in/duncanwoodpro/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={linkedin}
              alt="LinkedIn"
              className="w-auto h-10 object-cover mr-4"
            />
          </a>
          <a
            href="https://github.com/Duncan-Wood"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={github}
              alt="Github"
              className="w-auto h-10 object-cover mr-4"
            />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={resume}
              alt="Resume"
              className="w-auto h-10 object-cover"
            />
          </a>
        </div>
      </div>
      <div className="flex justify-center">
        <form
          id="contact__form"
          name="contact"
          data-netlify="true"
          ref={form}
          onSubmit={sendEmail}
          className="space-y-4"
        >
          <input type="hidden" name="form-name" value="contact" />
          <div>
            <label
              className="block text-gray-700 font-bold mb-2 flex justify-center"
              htmlFor="name"
            >
              Name
            </label>
            <input
              className="w-full border border-gray-400 p-2 rounded-lg"
              type="text"
              id="name"
              name="name"
              autoComplete="name"
            />
          </div>
          <div>
            <label
              className="block text-gray-700 font-bold mb-2 flex justify-center"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="w-full border border-gray-400 p-2 rounded-lg"
              type="email"
              id="email"
              name="email"
              autoComplete="email"
            />
          </div>
          <div>
            <label
              className="block text-gray-700 font-bold mb-2 flex justify-center"
              htmlFor="contact__formMessage"
            >
              Message
            </label>
            <textarea
              id="contact__formMessage"
              className="w-full border border-gray-400 p-2 rounded-lg"
              name="message"
              rows={gameProgress ? 6 : undefined}
              defaultValue={gameProgress}
            />
          </div>
          <div className="flex justify-center">
            <Button type="submit" value="Send">
              Send
            </Button>
          </div>
          {status === "success" && (
            <p role="status" className="text-center text-green-600 font-medium">
              Thanks — your message is on its way.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-center text-red-600 font-medium">
              Something went wrong — email me directly at{" "}
              <a href="mailto:duncanwoodpro@gmail.com" className="underline">
                duncanwoodpro@gmail.com
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;
