/**
 * Resume & Bio-data Website — Interactive Behavior (jQuery)
 * Keeps all interactions progressive, keyboard-accessible, and beginner-readable.
 */

/* global jQuery */
(function ($) {
  "use strict";

  if (!$) {
    return;
  }

  $(function () {
    initMobileNav();
    initPrintButtons();
    initSkillFilters();
    initProjectToggles();
    initCopyButtons();
    initContactForm();
  });

  /**
   * 1. Accessible mobile navigation drawer toggle
   */
  function initMobileNav() {
    var $toggle = $("#nav-toggle");
    var $nav = $("#primary-nav");
    var mobileQuery = window.matchMedia("(max-width: 768px)");

    if (!$toggle.length || !$nav.length) {
      return;
    }

    function syncNavForViewport() {
      if (!mobileQuery.matches) {
        $toggle.attr("aria-expanded", "false");
      }
    }

    syncNavForViewport();
    $(window).on("resize", syncNavForViewport);

    $toggle.on("click", function () {
      var isOpen = $toggle.attr("aria-expanded") === "true";
      $toggle.attr("aria-expanded", String(!isOpen));
    });

    // Close mobile menu on Escape and return focus to toggle button
    $(document).on("keydown", function (event) {
      if (event.key === "Escape" && mobileQuery.matches && $toggle.attr("aria-expanded") === "true") {
        $toggle.attr("aria-expanded", "false");
        $toggle.trigger("focus");
      }
    });
  }

  /**
   * 2. Print / Save as PDF buttons on Resume and Bio-data pages
   */
  function initPrintButtons() {
    $(".js-print-btn").on("click", function () {
      window.print();
    });
  }

  /**
   * 3. Resume page: Filter Technical Skills & Languages by category
   */
  function initSkillFilters() {
    var $buttons = $(".filter-btn");
    var $groups = $(".skill-group");
    var $status = $("#skills-status");

    if (!$buttons.length || !$groups.length) {
      return;
    }

    $buttons.on("click", function () {
      var $activeBtn = $(this);
      var selected = $activeBtn.data("filter");

      $buttons.attr("aria-pressed", "false");
      $activeBtn.attr("aria-pressed", "true");

      var visibleCount = 0;
      $groups.each(function () {
        var $group = $(this);
        var category = $group.data("category");
        var shouldShow = selected === "all" || category === selected;

        if (shouldShow) {
          $group.removeAttr("hidden");
          visibleCount += 1;
        } else {
          $group.attr("hidden", true);
        }
      });

      if ($status.length) {
        var label = $activeBtn.text().trim();
        $status.text("Showing " + visibleCount + " skill group" + (visibleCount === 1 ? "" : "s") + " for " + label + ".");
      }
    });
  }

  /**
   * 4. Resume page: Expand or collapse extra project details
   */
  function initProjectToggles() {
    $(".toggle-details-btn").on("click", function () {
      var $btn = $(this);
      var targetId = $btn.attr("aria-controls");
      var $panel = $("#" + targetId);

      if (!$panel.length) {
        return;
      }

      var isExpanded = $btn.attr("aria-expanded") === "true";
      $btn.attr("aria-expanded", String(!isExpanded));

      if (isExpanded) {
        $panel.attr("hidden", true);
        $btn.text("Show project details");
      } else {
        $panel.removeAttr("hidden");
        $btn.text("Hide project details");
      }
    });
  }

  /**
   * 5. Bio-data page: Quick-copy contact details with polite screen-reader feedback
   */
  function initCopyButtons() {
    var $status = $("#copy-status");

    $(".js-copy-btn").on("click", function () {
      var $btn = $(this);
      var value = String($btn.attr("data-copy-value") || "");
      var label = String($btn.attr("data-copy-label") || "Contact detail");

      if (!value) {
        return;
      }

      function announceSuccess() {
        if ($status.length) {
          $status.text(label + " copied to clipboard: " + value).removeAttr("hidden");
        }
      }

      function announceManualFallback() {
        if ($status.length) {
          $status.text("Select and copy " + label.toLowerCase() + ": " + value).removeAttr("hidden");
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(announceSuccess, function () {
          fallbackCopy(value, announceSuccess, announceManualFallback);
        });
      } else {
        fallbackCopy(value, announceSuccess, announceManualFallback);
      }
    });
  }

  function fallbackCopy(text, onSuccess, onFailure) {
    var $temp = $("<textarea>")
      .val(text)
      .css({ position: "fixed", left: "-9999px", top: "0" })
      .appendTo("body");
    $temp[0].select();
    try {
      var ok = document.execCommand("copy");
      if (ok) {
        onSuccess();
      } else if (onFailure) {
        onFailure();
      }
    } catch (_) {
      if (onFailure) {
        onFailure();
      }
    } finally {
      $temp.remove();
    }
  }

  /**
   * 6. Home page: Accessible client-side contact form validation
   */
  function initContactForm() {
    var $form = $("#contact-form");
    if (!$form.length) {
      return;
    }

    var $summary = $("#form-error-summary");
    var $summaryList = $("#form-error-list");
    var $status = $("#form-status");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var validators = {
      "contact-name": function (val) {
        if (!val) {
          return "Please enter your name.";
        }
        if (val.length < 2) {
          return "Name must be at least 2 characters.";
        }
        return "";
      },
      "contact-email": function (val) {
        if (!val) {
          return "Please enter your email address.";
        }
        if (!emailPattern.test(val)) {
          return "Please enter a valid email address (for example, name@example.com).";
        }
        return "";
      },
      "contact-subject": function (val) {
        if (!val) {
          return "Please enter a subject for your message.";
        }
        if (val.length < 3) {
          return "Subject must be at least 3 characters.";
        }
        return "";
      },
      "contact-message": function (val) {
        if (!val) {
          return "Please write a brief message.";
        }
        if (val.length < 10) {
          return "Message must be at least 10 characters long.";
        }
        return "";
      }
    };

    function validateField(fieldId) {
      var $input = $("#" + fieldId);
      var $error = $("#" + fieldId + "-error");
      var value = $.trim($input.val() || "");
      var message = validators[fieldId](value);

      if (message) {
        $input.attr("aria-invalid", "true");
        $error.text(message).removeAttr("hidden");
      } else {
        $input.removeAttr("aria-invalid");
        $error.text("").attr("hidden", true);
      }

      return message;
    }

    // Validate individual fields on blur after user interaction
    $.each(validators, function (fieldId) {
      $("#" + fieldId).on("blur", function () {
        validateField(fieldId);
      });
    });

    $form.on("submit", function (event) {
      event.preventDefault();
      $status.attr("hidden", true).empty();

      var errors = [];
      var firstInvalidId = null;

      $.each(validators, function (fieldId) {
        var msg = validateField(fieldId);
        if (msg) {
          errors.push({ id: fieldId, message: msg });
          if (!firstInvalidId) {
            firstInvalidId = fieldId;
          }
        }
      });

      if (errors.length > 0) {
        $summaryList.empty();
        $.each(errors, function (_, err) {
          var $link = $("<a>")
            .attr("href", "#" + err.id)
            .text(err.message);
          $summaryList.append($("<li>").append($link));
        });
        $summary.removeAttr("hidden").trigger("focus");
        return;
      }

      $summary.attr("hidden", true);
      $summaryList.empty();

      var name = $.trim($("#contact-name").val());
      var email = $.trim($("#contact-email").val());
      var subject = $.trim($("#contact-subject").val());
      var message = $.trim($("#contact-message").val());
      var targetEmail = String($form.data("recipient-email") || "your.email@example.com");

      var mailtoHref =
        "mailto:" +
        encodeURIComponent(targetEmail) +
        "?subject=" +
        encodeURIComponent(subject + " — from " + name) +
        "&body=" +
        encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message);

      // Build confirmation safely using DOM methods (no raw HTML interpolation)
      var $title = $("<p>")
        .css({ fontWeight: "700", marginBottom: "0.35rem" })
        .text("Form validated successfully.");
      var $note = $("<p>")
        .css({ marginBottom: "0.65rem" })
        .text("Because this is a static site with no backend server, click below to open your email client with this message pre-filled.");
      var $mailtoLink = $("<a>")
        .addClass("btn btn-secondary btn-sm")
        .attr("href", mailtoHref)
        .text("Open in Email App");

      $status.append($title, $note, $mailtoLink).removeAttr("hidden");
      $form[0].reset();
    });
  }
})(window.jQuery);
