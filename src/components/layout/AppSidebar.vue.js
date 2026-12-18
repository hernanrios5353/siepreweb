import { RouterLink } from 'vue-router';
const { defineProps, defineEmits, } = {};
const props = defineProps();
const emit = defineEmits();
const items = [
    { name: 'dashboard', label: 'Dashboard', icon: 'M3 12l9-8 9 8v8a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z' },
    { name: 'products', label: 'Productos', icon: 'M4 7l8-4 8 4-8 4-8-4zm0 6l8 4 8-4M4 17l8 4 8-4' },
    { name: 'orders', label: 'Pedidos', icon: 'M6 2h12a2 2 0 0 1 2 2v18l-4-2-4 2-4-2-4 2V4a2 2 0 0 1 2-2zm2 6h8M8 12h8M8 16h5' },
];
function onToggle() {
    emit('toggle');
}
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
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    /** @type {__VLS_StyleScopedClasses['sidebar-top']} */ ;
    /** @type {__VLS_StyleScopedClasses['collapse-btn']} */ ;
    /** @type {__VLS_StyleScopedClasses['collapse-btn']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    /** @type {__VLS_StyleScopedClasses['collapse-btn']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav-label']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    /** @type {__VLS_StyleScopedClasses['sidebar-top']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav-link--active']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    /** @type {__VLS_StyleScopedClasses['nav-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.aside, __VLS_intrinsics.aside)({
        ...{ onDblclick: (onToggle) },
        ...{ class: "app-sidebar" },
        ...{ class: ({ 'app-sidebar--collapsed': __VLS_ctx.collapsed }) },
        'aria-label': "Navegación principal",
    });
    /** @type {__VLS_StyleScopedClasses['app-sidebar']} */ ;
    /** @type {__VLS_StyleScopedClasses['app-sidebar--collapsed']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "sidebar-top" },
    });
    /** @type {__VLS_StyleScopedClasses['sidebar-top']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (onToggle) },
        type: "button",
        ...{ class: "collapse-btn" },
        'aria-expanded': (!__VLS_ctx.collapsed),
        'aria-controls': "main-nav",
        title: (__VLS_ctx.collapsed ? 'Expandir menú' : 'Contraer menú'),
    });
    /** @type {__VLS_StyleScopedClasses['collapse-btn']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        'stroke-width': "2",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        d: "M9 6l6 6-6 6",
        'stroke-linecap': "round",
        'stroke-linejoin': "round",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
        id: "main-nav",
        ...{ class: "nav" },
    });
    /** @type {__VLS_StyleScopedClasses['nav']} */ ;
    const __VLS_0 = __VLS_tryAsConstant((__VLS_unwrap(items, {})[0]));
    for (const [item] of __VLS_vFor(__VLS_nonNull(__VLS_0))) {
        let __VLS_1;
        /** @ts-ignore @type { | typeof RouterLink | typeof RouterLink} */
        RouterLink;
        // @ts-ignore
        const __VLS_2 = __VLS_asFunctionalComponent1(__VLS_1, new {}({
            // @ts-ignore
            key: (item.name),
            // @ts-ignore
            ...{ class: "nav-link" },
            // @ts-ignore
            to: ({ name: item.name }),
            // @ts-ignore
            activeClass: "nav-link--active",
            // @ts-ignore
            title: (__VLS_ctx.collapsed ? item.label : undefined),
        }));
        const __VLS_3 = __VLS_2({
            key: (item.name),
            ...{ class: "nav-link" },
            to: ({ name: item.name }),
            activeClass: "nav-link--active",
            title: (__VLS_ctx.collapsed ? item.label : undefined),
        }, ...__VLS_functionalComponentArgsRest(__VLS_2));
        /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
        var __VLS_4;
        const { default: __VLS_6 } = __VLS_nonNull(__VLS_4.slots);
        __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
            ...{ class: "nav-icon" },
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            'stroke-width': "1.8",
            'aria-hidden': "true",
        });
        /** @type {__VLS_StyleScopedClasses['nav-icon']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
            d: (item.icon),
            'stroke-linecap': "round",
            'stroke-linejoin': "round",
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "nav-label" },
        });
        /** @type {__VLS_StyleScopedClasses['nav-label']} */ ;
        (item.label);
        // @ts-ignore
        [collapsed, collapsed, collapsed, collapsed, items,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
});
export default {};
