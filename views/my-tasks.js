import { renderAside } from "../scripts/components/aside.js";
import { initializeModalLogic} from "../scripts/modal.js";
import { renderKabanBoard } from "../scripts/components/kaban.js";

renderAside("my-tasks");
initializeModalLogic();
renderKabanBoard("my-tasks");
