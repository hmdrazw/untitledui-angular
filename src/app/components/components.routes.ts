import {Routes} from '@angular/router';

export const componentsRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import("./components").then((c) => c.Components),
    }, {
        path: 'featured-icons',
        loadComponent: () => import("./featured-icons/featured-icons").then((c) => c.FeaturedIcons),
    }, {
        path: 'buttons',
        loadComponent: () => import("./buttons/buttons").then((c) => c.Buttons),
    }, {
        path: 'social-buttons',
        loadComponent: () => import("./social-buttons/social-buttons").then((c) => c.SocialButtons),
    }, {
        path: 'mobile-app-store-buttons',
        loadComponent: () => import("./mobile-app-store-buttons/mobile-app-store-buttons").then((c) => c.MobileAppStoreButtons),
    }, {
        path: 'utility-buttons',
        loadComponent: () => import("./utility-buttons/utility-buttons").then((c) => c.UtilityButtons),
    }, {
        path: 'button-groups',
        loadComponent: () => import("./button-groups/button-groups").then((c) => c.ButtonGroups),
    }, {
        path: 'badges',
        loadComponent: () => import("./badges/badges").then((c) => c.Badges),
    }, {
        path: 'badge-groups',
        loadComponent: () => import("./badge-groups/badge-groups").then((c) => c.BadgeGroups),
    }, {
        path: 'tags',
        loadComponent: () => import("./tags/tags").then((c) => c.Tags),
    }, {
        path: 'dropdowns',
        loadComponent: () => import("./dropdowns/dropdowns").then((c) => c.Dropdowns),
    }, {
        path: 'select',
        loadComponent: () => import("./select/select").then((c) => c.Select),
    }, {
        path: 'inputs',
        loadComponent: () => import("./inputs/inputs").then((c) => c.Inputs),
    }, {
        path: 'textareas',
        loadComponent: () => import("./textareas/textareas").then((c) => c.Textareas),
    }, {
        path: 'verification-code-inputs',
        loadComponent: () => import("./verification-code-inputs/verification-code-inputs").then((c) => c.VerificationCodeInputs),
    }, {
        path: 'text-editors',
        loadComponent: () => import("./text-editors/text-editors").then((c) => c.TextEditors),
    }, {
        path: 'toggles',
        loadComponent: () => import("./toggles/toggles").then((c) => c.Toggles),
    }, {
        path: 'checkboxes',
        loadComponent: () => import("./checkboxes/checkboxes").then((c) => c.Checkboxes),
    }, {
        path: 'radio-buttons',
        loadComponent: () => import("./radio-buttons/radio-buttons").then((c) => c.RadioButtons),
    }, {
        path: 'radio-groups',
        loadComponent: () => import("./radio-groups/radio-groups").then((c) => c.RadioGroups),
    }, {
        path: 'avatars',
        loadComponent: () => import("./avatars/avatars").then((c) => c.Avatars),
    }, {
        path: 'tooltips',
        loadComponent: () => import("./tooltips/tooltips").then((c) => c.Tooltips),
    }, {
        path: 'progress-indicators',
        loadComponent: () => import("./progress-indicators/progress-indicators").then((c) => c.ProgressIndicators),
    }, {
        path: 'sliders',
        loadComponent: () => import("./sliders/sliders").then((c) => c.Sliders),
    }, {
        path: 'video-players',
        loadComponent: () => import("./video-players/video-players").then((c) => c.VideoPlayers),
    }, {
        path: 'credit-cards',
        loadComponent: () => import("./credit-cards/credit-cards").then((c) => c.CreditCards),
    }, {
        path: 'qr-codes',
        loadComponent: () => import("./qr-codes/qr-codes").then((c) => c.QrCodes),
    }, {
        path: 'illustrations',
        loadComponent: () => import("./illustrations/illustrations").then((c) => c.Illustrations),
    }, {
        path: 'rating-badge-and-stars',
        loadComponent: () => import("./rating-badge-and-stars/rating-badge-and-stars").then((c) => c.RatingBadgeAndStars),
    }
];
