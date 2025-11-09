import { supabase } from "./supabaseClient.js";
import { showError, showPropertyModal } from "./ui.js";

async function fetchProperties() {
  try {
    const { data: properties, error } = await supabase
      .from('properties')
      .select(`
        *,
        landlord:users!properties_landlord_id_fkey (
          first_name,
          last_name,
          email,
          mobile
        )
      `)
      .eq('status', 'Approved');

    if (error) throw error;

    const fullProperties = await Promise.all(
      properties.map(async (p) => {
        const { data: amenities } = await supabase
          .from('amenities')
          .select('*')
          .eq('property_id', p.property_id)
          .eq('is_included', true);

        const { data: images } = await supabase
          .from('property_images')
          .select('*')
          .eq('property_id', p.property_id)
          .limit(1);

        return { ...p, amenities, images };
      })
    );

    displayProperties(fullProperties);
    document.getElementById('loading').style.display = 'none';
  } catch (error) {
    console.error('Error fetching properties:', error);
    document.getElementById('loading').style.display = 'none';
    showError('Unable to load properties. Please try again.');
  }
}


export function renderProperties(properties) {
  const grid = document.getElementById("properties-grid");
  if (!properties.length) {
    grid.innerHTML = "<p class='loading'>No properties found.</p>";
    return;
  }

  grid.innerHTML = properties
    .map(
      (p) => `
      <div class="property-card" data-id="${p.property_id}">
        <div class="property-image">🏠</div>
        <div class="property-info">
          <span class="property-type">${p.type || "Property"}</span>
          <h3>${p.type || ""} in ${p.city || ""}</h3>
          <p>📍 ${p.address || ""}, ${p.barangay || ""}</p>
          <div class="property-price">₱${Number(p.monthly_rent).toLocaleString()}/month</div>
        </div>
      </div>
    `
    )
    .join("");

  document.querySelectorAll(".property-card").forEach((card) => {
    card.addEventListener("click", () => {
      const property = properties.find((x) => x.property_id === card.dataset.id);
      if (property) showPropertyModal(property);
    });
  });
}
