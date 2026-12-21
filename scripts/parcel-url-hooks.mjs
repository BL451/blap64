import { registerHooks } from 'node:module';

registerHooks({
    resolve(specifier, context, next) {
        if (specifier.startsWith('url:')) {
            return { url: `data:text/javascript,export default ${encodeURIComponent(JSON.stringify(specifier.slice(4)))}`, shortCircuit: true };
        }
        return next(specifier, context);
    },
});
