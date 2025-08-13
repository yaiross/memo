import { useState } from "react";

function useSideBar() {
  const hotamLogoLink = 'http://laka.sites.airnet/sites/hotam/default.aspx';
  const madorLogoLink = 'http://laka.sites.airnet/sites/hotam/anaf_hova/MaarahotMeida/_layouts/15/start.aspx#/';

  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  const handleSidebarMouseOver = (): void => {
    setDropdownOpen(true);
  };

  const handleSidebarMouseLeave = (): void => {
    setDropdownOpen(false);
  };

  return {
    dropdownOpen,
    hotamLogoLink,
    madorLogoLink,
    handleSidebarMouseOver,
    handleSidebarMouseLeave
  };
}

export default useSideBar;