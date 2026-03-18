import { ReactRenderer } from "@atlaskit/renderer";
import { document } from "./document.ts";

function App() {
  return (
    <div>
      Document:
      <ReactRenderer document={document} />
    </div>
  );
}

export default App;
