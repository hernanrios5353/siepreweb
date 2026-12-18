import { computed } from 'vue';
const { defineProps, defineEmits, withDefaults, } = {};
let counter = 0;
const props = withDefaults(defineProps(), { disabled: false });
const emit = defineEmits();
const autoId = `ui-select-${++counter}`;
const selectId = computed(() => props.id ?? autoId);
function onChange(event) {
    emit('update:modelValue', event.target.value);
}
const __VLS_defaults = { disabled: false };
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
    /** @type {__VLS_StyleScopedClasses['ui-field__control']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "ui-field" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-field']} */ ;
    if (__VLS_ctx.label) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.label, __VLS_intrinsics.label)({
            for: (__VLS_unwrap(selectId, {})[0]),
            ...{ class: "ui-field__label" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-field__label']} */ ;
        (__VLS_ctx.label);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.select, __VLS_intrinsics.select)({
        ...{ onChange: (onChange) },
        id: (__VLS_unwrap(selectId, {})[0]),
        ...{ class: "ui-field__control" },
        ...{ class: ({ 'ui-field__control--error': !!__VLS_ctx.error }) },
        value: (__VLS_ctx.modelValue),
        disabled: (__VLS_ctx.disabled),
        'aria-invalid': (__VLS_ctx.error ? 'true' : undefined),
    });
    /** @type {__VLS_StyleScopedClasses['ui-field__control']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-field__control--error']} */ ;
    const __VLS_0 = __VLS_tryAsConstant((__VLS_ctx.options));
    for (const [opt] of __VLS_vFor(__VLS_nonNull(__VLS_0))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.option, __VLS_intrinsics.option)({
            key: (opt.value),
            value: (opt.value),
        });
        (opt.label);
        // @ts-ignore
        [label, label, selectId, selectId, error, error, modelValue, disabled, options,];
    }
    if (__VLS_ctx.error) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({
            ...{ class: "ui-field__error" },
            role: "alert",
        });
        /** @type {__VLS_StyleScopedClasses['ui-field__error']} */ ;
        (__VLS_ctx.error);
    }
    // @ts-ignore
    [error, error,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
