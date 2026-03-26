const mix = require('laravel-mix');
const autoprefixer = require('autoprefixer');

mix.setPublicPath('dist');

mix.js('src/js/main.js', 'js');

mix.sass('src/scss/style.scss', 'css', {
    sassOptions: {
        outputStyle: 'expanded'
    }
}).options({
    postCss: [
        autoprefixer({
            overrideBrowserslist: ['last 6 versions'],
            grid: true
        })
    ]
});

if (mix.inProduction()) {
    mix.version();
} else {
    mix.sourceMaps();
}

mix.disableNotifications();