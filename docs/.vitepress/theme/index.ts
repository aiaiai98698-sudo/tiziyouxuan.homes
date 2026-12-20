import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import './styles/tokens.css';
import './styles/custom.css';
import CustomLayout from './layouts/CustomLayout.vue';

import BrandLogo from './components/BrandLogo.vue';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import HomeView from './components/HomeView.vue';
import DualPlanSelector from './components/DualPlanSelector.vue';
import ComparisonDesk from './components/ComparisonDesk.vue';
import ExtraTrafficCalculator from './components/ExtraTrafficCalculator.vue';
import UpgradeCalculator from './components/UpgradeCalculator.vue';
import DowngradeCalculator from './components/DowngradeCalculator.vue';
import AlternativeFinder from './components/AlternativeFinder.vue';
import ShortlistPanel from './components/ShortlistPanel.vue';
import SamePriceExplorer from './components/SamePriceExplorer.vue';
import SameQuotaExplorer from './components/SameQuotaExplorer.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import BrandProfileView from './components/BrandProfileView.vue';
import EvidenceBadge from './components/EvidenceBadge.vue';
import AffiliateLink from './components/AffiliateLink.vue';
import CommercialDisclosure from './components/CommercialDisclosure.vue';
import EditorialReviewStatus from './components/EditorialReviewStatus.vue';
import SearchDialog from './components/SearchDialog.vue';
import ClientsExplorer from './components/ClientsExplorer.vue';
import AiToolsExplorer from './components/AiToolsExplorer.vue';
import FreeResourcesExplorer from './components/FreeResourcesExplorer.vue';
import ShortDramaExplorer from './components/ShortDramaExplorer.vue';
import GuangsuyunSnapshots from './components/GuangsuyunSnapshots.vue';
import QuotaGapChart from './components/QuotaGapChart.vue';
import MarginalCostChart from './components/MarginalCostChart.vue';

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app }) {
    app.component('BrandLogo', BrandLogo);
    app.component('SiteHeader', SiteHeader);
    app.component('SiteFooter', SiteFooter);
    app.component('HomeView', HomeView);
    app.component('DualPlanSelector', DualPlanSelector);
    app.component('ComparisonDesk', ComparisonDesk);
    app.component('ExtraTrafficCalculator', ExtraTrafficCalculator);
    app.component('UpgradeCalculator', UpgradeCalculator);
    app.component('DowngradeCalculator', DowngradeCalculator);
    app.component('AlternativeFinder', AlternativeFinder);
    app.component('ShortlistPanel', ShortlistPanel);
    app.component('SamePriceExplorer', SamePriceExplorer);
    app.component('SameQuotaExplorer', SameQuotaExplorer);
    app.component('BrandDirectory', BrandDirectory);
    app.component('BrandProfileView', BrandProfileView);
    app.component('EvidenceBadge', EvidenceBadge);
    app.component('AffiliateLink', AffiliateLink);
    app.component('CommercialDisclosure', CommercialDisclosure);
    app.component('EditorialReviewStatus', EditorialReviewStatus);
    app.component('SearchDialog', SearchDialog);
    app.component('ClientsExplorer', ClientsExplorer);
    app.component('AiToolsExplorer', AiToolsExplorer);
    app.component('FreeResourcesExplorer', FreeResourcesExplorer);
    app.component('ShortDramaExplorer', ShortDramaExplorer);
    app.component('GuangsuyunSnapshots', GuangsuyunSnapshots);
    app.component('QuotaGapChart', QuotaGapChart);
    app.component('MarginalCostChart', MarginalCostChart);
  },
} satisfies Theme;
