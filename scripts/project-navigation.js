// Keep the expanded menu readable on narrow screens, using the existing theme's scroll behavior.
hexo.extend.injector.register('head_end', '<style id="project-navigation-mobile">@media (max-width:480px){.navbar-main .navbar-menu{justify-content:flex-start}.navbar-main .navbar-start .navbar-item{padding-inline:.25rem;white-space:nowrap}}</style>');
