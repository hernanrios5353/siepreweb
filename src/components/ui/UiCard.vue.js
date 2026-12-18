const { defineProps, withDefaults, } = {};
const __VLS_props = withDefaults(defineProps(), {});
const __VLS_defaults = {};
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
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "ui-card" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-card']} */ ;
    if (__VLS_ctx.title || __VLS_ctx.subtitle || __VLS_ctx.$slots.header) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
            ...{ class: "ui-card__header" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-card__header']} */ ;
        var __VLS_0 = {};
        if (__VLS_ctx.title) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
                ...{ class: "ui-card__title" },
            });
            /** @type {__VLS_StyleScopedClasses['ui-card__title']} */ ;
            (__VLS_ctx.title);
        }
        if (__VLS_ctx.subtitle) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
                ...{ class: "ui-card__subtitle" },
            });
            /** @type {__VLS_StyleScopedClasses['ui-card__subtitle']} */ ;
            (__VLS_ctx.subtitle);
        }
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "ui-card__body" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-card__body']} */ ;
    var __VLS_2 = {};
    if (__VLS_ctx.$slots.footer) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.footer, __VLS_intrinsics.footer)({
            ...{ class: "ui-card__footer" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-card__footer']} */ ;
        var __VLS_4 = {};
    }
    var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2, __VLS_5 = __VLS_4;
    // @ts-ignore
    [title, title, title, subtitle, subtitle, subtitle, $slots, $slots,];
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
