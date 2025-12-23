import { topper_tabs, topper_cards } from "@/scripts/elements";

// -----------------------------------------------------------------------------
// Actions
// -----------------------------------------------------------------------------

const changeTab = (tabName: string) => {
  const selectedTab = topper_tabs
    .values()
    .find((tab) => tab.id === tabName)?.id;

  topper_cards.values().forEach((card) => {
    if (selectedTab && card.id === `card-${selectedTab}`) {
      card.classList.remove("topper__card--hidden");
    } else {
      card.classList.add("topper__card--hidden");
    }
  });
};

// -----------------------------------------------------------------------------
// Listeners
// -----------------------------------------------------------------------------

topper_tabs.forEach((tab) => {
  tab.addEventListener("change", () => {
    changeTab(tab.id);
  });
});
