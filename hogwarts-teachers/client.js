const Hmp = Imports.get("hmp-lib");

let hudView = -1;
let hudReady = false;
let latestVitals = { hp: 100, hunger: 100, thirst: 100, level: 1, xp: 0 };

function initHud() {
  if (hudView >= 0) return;
  try {
    hudView = Web.createView("fw://resources/hogwarts-teachers/hud.html", {
      visible: true,
      focus: false,
      zIndex: 50
    });
    if (hudView >= 0) {
      Web.on(hudView, "ready", () => {
        hudReady = true;
        Web.emit(hudView, "vitals", latestVitals);
      });
    } else {
      setTimeout(initHud, 1000);
    }
  } catch (e) {
    setTimeout(initHud, 1000);
  }
}

initHud();

Events.onServer("hogwarts:syncVitals", (raw) => {
  latestVitals = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (hudView >= 0 && hudReady) {
    Web.emit(hudView, "vitals", latestVitals);
  }
});

Hmp.input.shortcuts.register({
  resource: "hogwarts-teachers",
  id: "open-schedule",
  key: "f2",
  label: "Open Hogwarts Class Schedule",
  category: "Hogwarts RP",
  handler: () => {
    Events.emitServer("hogwarts:openSchedule");
  }
});
