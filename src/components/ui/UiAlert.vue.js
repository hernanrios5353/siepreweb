const { defineProps, withDefaults, } = {};
const __VLS_props = withDefaults(defineProps(), { variant: 'error' });
const __VLS_defaults = { variant: 'error' };
void __VLS_defaults;
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
const __VLS_template = () => {
    void {};
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "ui-alert" },
        ...{ class: (`ui-alert--${__VLS_ctx.variant}`) },
        role: "alert",
        'aria-live': "polite",
    });
    /** @type {__VLS_StyleScopedClasses['ui-alert']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "ui-alert__icon" },
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['ui-alert__icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "ui-alert__text" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-alert__text']} */ ;
    var __VLS_0 = {};
    (__VLS_ctx.message);
    var __VLS_1 = __VLS_0;
    // @ts-ignore
    [variant, message,];
    return {
        __VLS_Slots: {},
    };
};
void [__VLS_template, {}];
const __VLS_base = (await import('vue')).defineComponent({
    __typeProps: {},
    props: {},
});
const __VLS_export = {};
export default {};
