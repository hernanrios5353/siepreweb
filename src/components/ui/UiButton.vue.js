const { defineProps, defineEmits, withDefaults, } = {};
const props = withDefaults(defineProps(), {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    type: 'button',
});
const emit = defineEmits();
function onClick(event) {
    if (props.disabled || props.loading)
        return;
    emit('click', event);
}
const __VLS_defaults = {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    type: 'button',
};
void __VLS_defaults;
const __VLS_ctx = {
    ...{},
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
    /** @type {__VLS_StyleScopedClasses['ui-btn--primary']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-btn--secondary']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-btn--ghost']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-btn--danger']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-btn']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (onClick) },
        type: (__VLS_ctx.type),
        ...{ class: "ui-btn" },
        ...{ class: ([`ui-btn--${__VLS_ctx.variant}`, `ui-btn--${__VLS_ctx.size}`]) },
        disabled: (__VLS_ctx.disabled || __VLS_ctx.loading),
        'aria-busy': (__VLS_ctx.loading || undefined),
    });
    /** @type {__VLS_StyleScopedClasses['ui-btn']} */ ;
    if (__VLS_ctx.loading) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "ui-btn__spinner" },
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['ui-btn__spinner']} */ ;
    }
    var __VLS_0 = {};
    var __VLS_1 = __VLS_0;
    // @ts-ignore
    [type, variant, size, disabled, loading, loading, loading,];
    return {
        __VLS_Slots: {},
    };
};
void [__VLS_template, {}];
const __VLS_base = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_export = {};
export default {};
