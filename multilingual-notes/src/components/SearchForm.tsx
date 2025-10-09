import { Form } from "react-hook-form";

export default function SearchForm({ onSearch }) {
  return (
    <div className="flex gap-2 items-center">
      <Form action={onSearch}>
        <select className="border-2 border-gray-300 rounded-md p-2">
          <option value="en"> English</option>
          <option value="es"> Spanish</option>
          <option value="fr"> French</option>
        </select>
        <input
          type="text"
          className="border-2 border-gray-300 rounded-md p-2"
          placeholder="Search Title"
        ></input>
      </Form>
    </div>
  );
}
