import { renderAside } from "../scripts/components/aside.js";
import { initializeModalLogic} from "../scripts/modal.js";
import { renderKabanBoard } from "../scripts/components/kaban.js";

renderAside("dashboard");
initializeModalLogic();
renderKabanBoard("all");
