<script setup>
import PromoTableRow from "./PromoTableRow.vue";

const props = defineProps({
  items: { type: Array, required: true },
  filter: { type: String, required: true },
});
</script>

<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr class="head-main">
          <th rowspan="2" style="vertical-align: middle">Produit</th>
          <th rowspan="2" style="vertical-align: middle">Prix initial</th>
          <th colspan="2" class="col-carrefour">🏪 Réduction Carrefour</th>
          <th colspan="2" class="col-appli">📱 Remboursements applis</th>
          <th rowspan="2" style="vertical-align: middle">Prix net final</th>
          <th rowspan="2" style="vertical-align: middle">Économie totale</th>
          <th rowspan="2" style="vertical-align: middle">Statut</th>
          <th rowspan="2"></th>
        </tr>
        <tr class="head-sub">
          <th class="col-carrefour">Type &amp; réduction</th>
          <th>Prix après Carrefour</th>
          <th class="col-appli">Plateformes &amp; remb. (sur prix fort)</th>
          <th>Total remboursé</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!items.length">
          <td colspan="10">
            <div class="empty">
              <div class="empty-icon">🛍️</div>
              <p v-if="filter === 'all'">
                Aucun article pour l'instant.<br />Ajoute ta première promo
                ci-dessus !
              </p>
              <p v-else>Aucun article dans cette catégorie.</p>
            </div>
          </td>
        </tr>
        <PromoTableRow v-for="item in items" :key="item.id" :item="item" />
      </tbody>
    </table>
  </div>
</template>
