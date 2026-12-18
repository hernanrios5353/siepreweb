import { computed } from 'vue';
const { defineProps, defineEmits, withDefaults, } = {};
let counter = 0;
const props = withDefaults(defineProps(), {
    type: 'text',
    disabled: false,
    required: false,
});
const emit = defineEmits();
const autoId = `ui-input-${++counter}`;
const inputId = computed(() => props.id ?? autoId);
const describedBy = computed(() => {
    const ids = [];
    if (props.error)
        ids.push(`${inputId.value}-error`);
    if (props.hint)
        ids.push(`${inputId.value}-hint`);
    return ids.length ? ids.join(' ') : undefined;
});
function onInput(event) {
    const target = event.target;
    const raw = target.value;
    emit('update:modelValue', props.type === 'number' ? Number(raw) : raw);
}
const __VLS_defaults = {
    type: 'text',
    disabled: false,
    required: false,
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
    /** @type {__VLS_StyleScopedClasses['ui-field__control']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-field__control']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "ui-field" },
    });
    /** @type {__VLS_StyleScopedClasses['ui-field']} */ ;
    if (__VLS_ctx.label) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.label, __VLS_intrinsics.label)({
            for: (__VLS_unwrap(inputId, {})[0]),
            ...{ class: "ui-field__label" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-field__label']} */ ;
        (__VLS_ctx.label);
        if (__VLS_ctx.required) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                'aria-hidden': "true",
            });
        }
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.input)({
        ...{ onInput: (onInput) },
        id: (__VLS_unwrap(inputId, {})[0]),
        ...{ class: "ui-field__control" },
        ...{ class: ({ 'ui-field__control--error': !!__VLS_ctx.error }) },
        type: (__VLS_ctx.type),
        value: (__VLS_ctx.modelValue),
        placeholder: (__VLS_ctx.placeholder),
        autocomplete: (__VLS_ctx.autocomplete),
        disabled: (__VLS_ctx.disabled),
        min: (__VLS_ctx.min),
        step: (__VLS_ctx.step),
        'aria-invalid': (__VLS_ctx.error ? 'true' : undefined),
        'aria-describedby': (__VLS_unwrap(describedBy, {})[0]),
    });
    /** @type {__VLS_StyleScopedClasses['ui-field__control']} */ ;
    /** @type {__VLS_StyleScopedClasses['ui-field__control--error']} */ ;
    if (__VLS_ctx.hint && !__VLS_ctx.error) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({
            id: (`${__VLS_unwrap(inputId, {})[0]}-hint`),
            ...{ class: "ui-field__hint" },
        });
        /** @type {__VLS_StyleScopedClasses['ui-field__hint']} */ ;
        (__VLS_ctx.hint);
    }
    if (__VLS_ctx.error) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({
            id: (`${__VLS_unwrap(inputId, {})[0]}-error`),
            ...{ class: "ui-field__error" },
            role: "alert",
        });
        /** @type {__VLS_StyleScopedClasses['ui-field__error']} */ ;
        (__VLS_ctx.error);
    }
    var __VLS_0 = {};
    var __VLS_1 = __VLS_0;
    // @ts-ignore
    [label, label, inputId, inputId, inputId, inputId, required, error, error, error, error, error, type, modelValue, placeholder, autocomplete, disabled, min, step, describedBy, hint, hint,];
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
