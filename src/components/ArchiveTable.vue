<script setup>
import ArchiveTableRow from "./ArchiveTableRow.vue";

defineProps({
  items: { type: Array, required: true },
});
</script>

<template>
  <div
    style="margin-bottom: 16px; font-size: 0.82rem; color: var(--muted)"
  >
    📦 Articles remboursés — archivés pour ta trace. Tu peux les supprimer ou
    les remettre en cours.
  </div>
  <div class="table-wrap">
    <table class="archive-table">
      <thead>
        <tr class="head-main">
          <th>Produit</th>
          <th>Prix initial</th>
          <th class="col-carrefour">Réduction Carrefour</th>
          <th class="col-appli">Remboursements applis</th>
          <th>Prix net final</th>
          <th>Économie totale</th>
          <th>Date remb.</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!items.length">
          <td colspan="8">
            <div class="empty">
              <div class="empty-icon">✅</div>
              <p>Aucun article remboursé pour l'instant.</p>
            </div>
          </td>
        </tr>
        <ArchiveTableRow v-for="item in items" :key="item.id" :item="item" />
      </tbody>
    </table>
  </div>
</template>
