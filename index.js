
  $(document).ready(function () {
    $(".serve").on("click", function () {
      const clickedItem = $(this);
      const currentDesc = clickedItem.next(".desc");

      // If already open, close it
      if (currentDesc.length) {
        currentDesc.slideUp(200, function () { $(this).remove(); });
        return;
      }

      // Close any other open descriptions
      $(".desc").slideUp(200, function () { $(this).remove(); });

      // Service descriptions
      const descriptions = {
        "Accounts Preparation": "We meticulously prepare accurate financial accounts tailored to your business. Our process ensures compliance and readiness for audits.",
        "GST & Income Tax": "Comprehensive GST and Income Tax filing solutions, keeping you compliant with current regulations and maximizing benefits.",
        "Bank Projection Reports": "Professionally crafted financial projection reports aiding you in loan approvals and strategic financial planning.",
        "TDS, TCS, ESI, PF Compliance": "Holistic management and filing of statutory deductions such as TDS, TCS, ESI, and PF compliance for legal adherence.",
        "MSME Consulting": "Expert consulting customized for Micro, Small, and Medium Enterprises to optimize financial and regulatory processes.",
        "Bank Loans Support": "Dedicated support with loan documentation and procedures to help you obtain favorable bank loans efficiently."
      };

      // Get the service name from data attribute
     const serviceName = clickedItem.data("service");
      const descText = descriptions[serviceName] || "Description coming soon.";

      // Create description element
      const $desc = $('<li class="desc" style="display:none;"></li>').text(descText);

      // Append after clicked item and show it
      clickedItem.after($desc);
      $desc.slideDown(250);
    });
  });
