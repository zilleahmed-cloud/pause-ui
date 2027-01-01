import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { LibraryIndex } from "./pages/library/LibraryIndex";
import { CardsPage } from "./pages/library/CardsPage";
import { NavigationPage } from "./pages/library/NavigationPage";
import { ButtonsPage } from "./pages/library/ButtonsPage";
import { PrimitivesPage } from "./pages/library/PrimitivesPage";
import { SectionsPage } from "./pages/library/SectionsPage";
import { GridsPage } from "./pages/library/GridsPage";
import { ColorManagement } from "./pages/ColorManagement";
import { TypographyManagement } from "./pages/TypographyManagement";
import { ProjectHistory } from "./pages/ProjectHistory";
import { UiKitIndex } from "./pages/ui-kit/UiKitIndex";
import { ButtonsPage as UiKitButtonsPage } from "./pages/ui-kit/ButtonsPage";
import { FormsPage } from "./pages/ui-kit/FormsPage";
import { DateTimePage } from "./pages/ui-kit/DateTimePage";
import { NavigationCategoryPage } from "./pages/ui-kit/NavigationCategoryPage";
import { OverlaysPage } from "./pages/ui-kit/OverlaysPage";
import { CollectionsPage } from "./pages/ui-kit/CollectionsPage";
import { ControlsPage } from "./pages/ui-kit/ControlsPage";
import { FeedbackPage } from "./pages/ui-kit/FeedbackPage";
import { LayoutCategoryPage } from "./pages/ui-kit/LayoutCategoryPage";
import { MediaPage } from "./pages/ui-kit/MediaPage";
import { PickersPage } from "./pages/ui-kit/PickersPage";
import { TypographyCategoryPage } from "./pages/ui-kit/TypographyCategoryPage";
import { DataDisplayPage } from "./pages/ui-kit/DataDisplayPage";
import { ColorsCategoryPage } from "./pages/ui-kit/ColorsCategoryPage";
import { UtilitiesPage } from "./pages/ui-kit/UtilitiesPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/library" element={<LibraryIndex />} />
      <Route path="/library/cards" element={<CardsPage />} />
      <Route path="/library/navigation" element={<NavigationPage />} />
      <Route path="/library/buttons" element={<ButtonsPage />} />
      <Route path="/library/primitives" element={<PrimitivesPage />} />
      <Route path="/library/sections" element={<SectionsPage />} />
      <Route path="/library/grids" element={<GridsPage />} />
      <Route path="/colors" element={<ColorManagement />} />
      <Route path="/typography" element={<TypographyManagement />} />
      <Route path="/history" element={<ProjectHistory />} />
      <Route path="/ui-kit" element={<UiKitIndex />} />
      <Route path="/ui-kit/buttons" element={<UiKitButtonsPage />} />
      <Route path="/ui-kit/forms" element={<FormsPage />} />
      <Route path="/ui-kit/date-time" element={<DateTimePage />} />
      <Route path="/ui-kit/navigation" element={<NavigationCategoryPage />} />
      <Route path="/ui-kit/overlays" element={<OverlaysPage />} />
      <Route path="/ui-kit/collections" element={<CollectionsPage />} />
      <Route path="/ui-kit/controls" element={<ControlsPage />} />
      <Route path="/ui-kit/feedback" element={<FeedbackPage />} />
      <Route path="/ui-kit/layout" element={<LayoutCategoryPage />} />
      <Route path="/ui-kit/media" element={<MediaPage />} />
      <Route path="/ui-kit/pickers" element={<PickersPage />} />
      <Route path="/ui-kit/typography" element={<TypographyCategoryPage />} />
      <Route path="/ui-kit/data-display" element={<DataDisplayPage />} />
      <Route path="/ui-kit/colors" element={<ColorsCategoryPage />} />
      <Route path="/ui-kit/utilities" element={<UtilitiesPage />} />
    </Routes>
  );
}

export default App;
