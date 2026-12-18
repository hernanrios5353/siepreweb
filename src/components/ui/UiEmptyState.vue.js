const { defineProps, withDefaults, } = {};
const __VLS_props = withDefaults(defineProps(), { title: 'Sin resultados' });
const __VLS_defaults = { title: 'Sin resultados' };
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
        ...{ class: "ui-empty" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-empty']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "ui-empty__title" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-empty__title']} */ ;
    (__VLS_ctx.title);
    if (__VLS_ctx.description) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "ui-empty__desc" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-empty__desc']} */ ;
        (__VLS_ctx.description);
    }
    if (__VLS_ctx.$slots.action) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "ui-empty__action" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-empty__action']} */ ;
        var __VLS_0 = {};
    }
    var __VLS_1 = __VLS_0;
    // @ts-ignore
    [title, description, description, $slots,];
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
