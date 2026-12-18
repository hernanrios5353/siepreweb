import { computed, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth.store';
import { useProductsStore } from '@/stores/products.store';
import { useOrdersStore } from '@/stores/orders.store';
import { formatCurrency } from '@/utils/formatters';
import UiCard from '@/components/ui/UiCard.vue';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiAlert from '@/components/ui/UiAlert.vue';
import UiSpinner from '@/components/ui/UiSpinner.vue';
const auth = useAuthStore();
const products = useProductsStore();
const orders = useOrdersStore();
onMounted(async () => {
    try {
        await auth.fetchMe();
    }
    catch {
        // 401 manejado globalmente por http.ts
    }
    await Promise.all([products.fetchAll(), orders.fetchAll()]);
});
const STATUS_ORDER = ['Pendiente', 'Procesando', 'Enviado', 'Entregado'];
const statusVariant = {
    Pendiente: 'warning',
    Procesando: 'info',
    Enviado: 'neutral',
    Entregado: 'success',
};
const ordersByStatus = computed(() => {
    const counts = {
        Pendiente: 0,
        Procesando: 0,
        Enviado: 0,
        Entregado: 0,
    };
    for (const order of orders.items) {
        counts[order.status] = (counts[order.status] ?? 0) + 1;
    }
    return counts;
});
const totalOrders = computed(() => orders.items.length);
const statusRows = computed(() => STATUS_ORDER.map((status) => {
    const count = ordersByStatus.value[status];
    const pct = totalOrders.value === 0 ? 0 : Math.round((count / totalOrders.value) * 100);
    return { status, count, pct, variant: statusVariant[status] };
}));
const totalRevenue = computed(() => orders.items.reduce((sum, o) => sum + o.total, 0));
const loading = computed(() => products.loading || orders.loading);
const errorMessage = computed(() => products.error || orders.error);
const displayName = computed(() => auth.user?.name ?? auth.profile?.email ?? 'Usuario');
async function reload() {
    await Promise.all([products.fetchAll(), orders.fetchAll()]);
}
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    auth: {},
    errorMessage: {},
    loading: {},
    products: {},
    orders: {},
});
const __VLS_template = () => {
    const { auth, errorMessage, loading, products, orders } = __VLS_dotValueBindings();
    void {};
    /** @type {__VLS_StyleScopedClasses['status-row']} */ ;
    /** @type {__VLS_StyleScopedClasses['status-row__pct']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "dash" },
    });
    /** @type {__VLS_StyleScopedClasses['dash']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "dash__head" },
    });
    /** @type {__VLS_StyleScopedClasses['dash__head']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
        ...{ class: "dash__title" },
    });
    /** @type {__VLS_StyleScopedClasses['dash__title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "dash__subtitle" },
    });
    /** @type {__VLS_StyleScopedClasses['dash__subtitle']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (__VLS_unwrap(displayName, {})[0]);
    if (auth.value.profile) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        (auth.value.profile.role);
    }
    const __VLS_0 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        ...{ 'onClick': {} },
        // @ts-ignore
        variant: "secondary",
        // @ts-ignore
        size: "sm",
        // @ts-ignore
        loading: (loading.value),
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onClick': {} },
        variant: "secondary",
        size: "sm",
        loading: (loading.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = {
        /** @type {typeof __VLS_5.click} */
        onClick: (reload),
    };
    void __VLS_6;
    var __VLS_3;
    var __VLS_4;
    const { default: __VLS_7 } = __VLS_nonNull(__VLS_3.slots);
    // @ts-ignore
    [displayName, auth, auth, loading,];
    if (errorMessage.value) {
        const __VLS_8 = UiAlert || UiAlert;
        // @ts-ignore
        const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new {}({
            // @ts-ignore
            variant: "error",
        }));
        const __VLS_10 = __VLS_9({
            variant: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_9));
        var __VLS_11;
        const { default: __VLS_13 } = __VLS_nonNull(__VLS_11.slots);
        (errorMessage.value);
        // @ts-ignore
        [errorMessage, errorMessage,];
    }
    if (loading.value && products.value.items.length === 0 && orders.value.items.length === 0) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "dash__loading" },
        });
        /** @type {__VLS_StyleScopedClasses['dash__loading']} */ ;
        const __VLS_14 = UiSpinner;
        // @ts-ignore
        const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new {}({}));
        const __VLS_16 = __VLS_15({}, ...__VLS_functionalComponentArgsRest(__VLS_15));
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "kpis" },
        });
        /** @type {__VLS_StyleScopedClasses['kpis']} */ ;
        const __VLS_19 = UiCard || UiCard;
        // @ts-ignore
        const __VLS_20 = __VLS_asFunctionalComponent1(__VLS_19, new {}({
            // @ts-ignore
            title: "Productos",
        }));
        const __VLS_21 = __VLS_20({
            title: "Productos",
        }, ...__VLS_functionalComponentArgsRest(__VLS_20));
        var __VLS_22;
        const { default: __VLS_24 } = __VLS_nonNull(__VLS_22.slots);
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "kpi__value" },
        });
        /** @type {__VLS_StyleScopedClasses['kpi__value']} */ ;
        (products.value.items.length);
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "kpi__hint" },
        });
        /** @type {__VLS_StyleScopedClasses['kpi__hint']} */ ;
        // @ts-ignore
        [loading, products, products, orders,];
        const __VLS_25 = UiCard || UiCard;
        // @ts-ignore
        const __VLS_26 = __VLS_asFunctionalComponent1(__VLS_25, new {}({
            // @ts-ignore
            title: "Pedidos",
        }));
        const __VLS_27 = __VLS_26({
            title: "Pedidos",
        }, ...__VLS_functionalComponentArgsRest(__VLS_26));
        var __VLS_28;
        const { default: __VLS_30 } = __VLS_nonNull(__VLS_28.slots);
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "kpi__value" },
        });
        /** @type {__VLS_StyleScopedClasses['kpi__value']} */ ;
        (orders.value.items.length);
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "kpi__hint" },
        });
        /** @type {__VLS_StyleScopedClasses['kpi__hint']} */ ;
        // @ts-ignore
        [orders,];
        const __VLS_31 = UiCard || UiCard;
        // @ts-ignore
        const __VLS_32 = __VLS_asFunctionalComponent1(__VLS_31, new {}({
            // @ts-ignore
            title: "Ingresos (S/)",
        }));
        const __VLS_33 = __VLS_32({
            title: "Ingresos (S/)",
        }, ...__VLS_functionalComponentArgsRest(__VLS_32));
        var __VLS_34;
        const { default: __VLS_36 } = __VLS_nonNull(__VLS_34.slots);
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "kpi__value" },
        });
        /** @type {__VLS_StyleScopedClasses['kpi__value']} */ ;
        (__VLS_unwrap(formatCurrency, {})[0](__VLS_unwrap(totalRevenue, {})[0]));
        __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
            ...{ class: "kpi__hint" },
        });
        /** @type {__VLS_StyleScopedClasses['kpi__hint']} */ ;
        // @ts-ignore
        [formatCurrency, totalRevenue,];
        const __VLS_37 = UiCard || UiCard;
        // @ts-ignore
        const __VLS_38 = __VLS_asFunctionalComponent1(__VLS_37, new {}({
            // @ts-ignore
            title: "Pedidos por estado",
            // @ts-ignore
            subtitle: "Distribución actual del flujo",
        }));
        const __VLS_39 = __VLS_38({
            title: "Pedidos por estado",
            subtitle: "Distribución actual del flujo",
        }, ...__VLS_functionalComponentArgsRest(__VLS_38));
        var __VLS_40;
        const { default: __VLS_42 } = __VLS_nonNull(__VLS_40.slots);
        __VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
            ...{ class: "status-list" },
        });
        /** @type {__VLS_StyleScopedClasses['status-list']} */ ;
        const __VLS_43 = __VLS_tryAsConstant((__VLS_unwrap(statusRows, {})[0]));
        for (const [row] of __VLS_vFor(__VLS_nonNull(__VLS_43))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
                key: (row.status),
                ...{ class: "status-row" },
            });
            /** @type {__VLS_StyleScopedClasses['status-row']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "status-row__head" },
            });
            /** @type {__VLS_StyleScopedClasses['status-row__head']} */ ;
            const __VLS_44 = UiBadge || UiBadge;
            // @ts-ignore
            const __VLS_45 = __VLS_asFunctionalComponent1(__VLS_44, new {}({
                // @ts-ignore
                variant: (row.variant),
            }));
            const __VLS_46 = __VLS_45({
                variant: (row.variant),
            }, ...__VLS_functionalComponentArgsRest(__VLS_45));
            var __VLS_47;
            const { default: __VLS_49 } = __VLS_nonNull(__VLS_47.slots);
            (row.status);
            // @ts-ignore
            [statusRows,];
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "status-row__count" },
            });
            /** @type {__VLS_StyleScopedClasses['status-row__count']} */ ;
            (row.count);
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "bar" },
                role: "presentation",
            });
            /** @type {__VLS_StyleScopedClasses['bar']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "bar__fill" },
                ...{ style: ({ width: row.pct + '%' }) },
            });
            /** @type {__VLS_StyleScopedClasses['bar__fill']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "status-row__pct" },
            });
            /** @type {__VLS_StyleScopedClasses['status-row__pct']} */ ;
            (row.pct);
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
